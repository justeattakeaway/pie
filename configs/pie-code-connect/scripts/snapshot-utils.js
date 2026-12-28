const { spawnSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SNAPSHOTS_DIR = path.join(ROOT, 'snapshots');
const CONFIG = './config/figma-react-components-batch.config.json';

// The batch manifest with the list of what actually gets published.
const MANIFEST = path.join(ROOT, 'components.figma.batch.json');

// Preloaded into the Figma CLI process so its fetch calls retry Figma API 429s.
const FETCH_RETRY_PRELOAD = path.join(__dirname, 'fetch-retry-preload.js');

// A full run averages about 4 Figma API calls per component; Figma's rate limit
// rejects bursts around 50 requests/minute, so leave a clear gap between previews.
const PREVIEW_INTERVAL_MS = 5000;

let lastPreviewFinishedAt = 0;

function sleepSync (ms) {
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

function waitForPreviewSlot () {
    const remaining = PREVIEW_INTERVAL_MS - (Date.now() - lastPreviewFinishedAt);

    if (remaining > 0) {
        sleepSync(remaining);
    }
}

function previewEnv () {
    const existing = process.env.NODE_OPTIONS ? `${process.env.NODE_OPTIONS} ` : '';

    return {
        ...process.env,
        NODE_OPTIONS: `${existing}--require=${FETCH_RETRY_PRELOAD}`,
    };
}

/**
 * The previews that make up one component's baseline, named for what they capture
 * rather than for the CLI flag that produces them.
 *
 * Code snapshots are temporarily disabled. Exposing nested component properties has
 * increased the number of possible combinations well beyond the CLI's 500-combination
 * limit, so comparing at most 500 no longer provides reliable observability.
 * Restore the `code` check (`--all --max-combinations 500`) once combination sampling
 * has been addressed.
 */
const CHECKS = [
    // `props` is the component's Figma property surface — its properties and variants.
    { label: 'props', flags: ['--inspect'] },
];

/**
 * Fields the CLI adds to a preview that describe where the template was built rather
 * than the component being previewed. `batchTemplateFilePath` is an absolute path to
 * the compiled template on whichever machine ran the preview, so it differs between
 * local runs and CI and would report every component as changed. Snapshots exist to
 * catch changes in the component, so these redundant fields are dropped before
 * serialising.
 */
const REDUNDANT_FIELDS = new Set(['batchTemplateFilePath']);

/**
 * Recursively removes redundant fields from parsed preview output.
 *
 * @param {unknown} value - Parsed preview output, or any nested value within it.
 * @returns {unknown} A copy with every redundant field removed.
 */
function stripRedundantFields (value) {
    if (Array.isArray(value)) {
        return value.map(stripRedundantFields);
    }

    if (value && typeof value === 'object') {
        return Object.fromEntries(Object.entries(value)
            .filter(([key]) => !REDUNDANT_FIELDS.has(key))
            .map(([key, entry]) => [key, stripRedundantFields(entry)]));
    }

    return value;
}

/**
 * Lists the component templates to snapshot, read from the batch manifest.
 *
 * @returns {{ component: string, templateFile: string }[]}
 * Entries sorted by component name, one per template, with `templateFile` relative
 * to the package root.
 */
function listTemplates () {
    const manifest = JSON.parse(fs.readFileSync(MANIFEST, 'utf8'));

    if (!Array.isArray(manifest)) {
        throw new Error(`expected ${path.basename(MANIFEST)} to contain an array of entries`);
    }

    const byTemplateFile = new Map();

    manifest.forEach(({ templateFile }, index) => {
        if (typeof templateFile !== 'string') {
            throw new Error(`entry ${index} of ${path.basename(MANIFEST)} has no templateFile`);
        }

        byTemplateFile.set(templateFile, {
            component: path.basename(templateFile).replace(/\.figma\.batch\.js$/, ''),
            templateFile,
        });
    });

    return [...byTemplateFile.values()].sort((a, b) => a.component.localeCompare(b.component));
}

/**
 * Resolves the snapshot file holding one check's baseline for a component.
 *
 * @param {string} component - Component name, e.g. `pie-button`.
 * @param {string} label - Check label, as found in `CHECKS`.
 * @returns {string} Absolute path to the snapshot file.
 */
function snapshotPathFor (component, label) {
    return path.join(SNAPSHOTS_DIR, `${component}.${label}.json`);
}

/**
 * Lines the CLI logs to stderr before doing any work. They carry no diagnostic value,
 * but they are all that is left on stderr when a preview fails, so strip them rather
 * than surfacing them as the error.
 */
const CLI_PREAMBLE = [
    /^Using ".*" parser\b/,
    /^If this is incorrect, please check/,
    /^Config file found, parsing\b/,
    /^Using label\b/,
    /^Using language\b/,
    /^Found: /,
    /^Previewing \d+ component\(s\)\.\.\.$/,
    /^Previewing all local Code Connect files\.\.\.$/,
];

/**
 * Reduces the CLI's stderr to the parts that say something about a failure.
 *
 * @param {string} stderr - Raw stderr from the preview.
 * @returns {string} The meaningful lines, joined, or an empty string.
 */
function filterMeaningfulCliOutput (stderr) {
    return (stderr || '')
        // eslint-disable-next-line no-control-regex
        .replace(/\u001b\[[0-9;]*m/g, '')
        .split('\n')
        .map((line) => line.trim())
        .filter((line) => line && !CLI_PREAMBLE.some((pattern) => pattern.test(line)))
        .join('; ');
}

/**
 * Detects the CLI warning that it could not read a node's property definitions.
 *
 * The CLI treats this as non-fatal: it carries on and emits a degraded preview (empty
 * `availableProperties`, only the default property combination rendered) and exits
 * with success. Left alone, that surfaces as every component "changed" — or, worse,
 * gets written into the baseline by `snapshot:update`. It is almost always a Figma
 * token that is missing a scope or has lost access to the file, so name that.
 *
 * @param {string} stderr - Raw stderr from the preview.
 * @returns {string|undefined} A message, or `undefined` if the warning is absent.
 */
function describeUnreadableProperties (stderr) {
    // eslint-disable-next-line no-control-regex
    const clean = (stderr || '').replace(/\u001b\[[0-9;]*m/g, '');
    const nodes = [...clean.matchAll(/Couldn't fetch property definitions for node ([\w:-]+)/g)].map(([, id]) => id);

    if (nodes.length === 0) return undefined;

    return `the Figma CLI could not fetch property definitions for node ${[...new Set(nodes)].join(', ')} — check that FIGMA_ACCESS_TOKEN has the "File content: Read" and "Code Connect: Write" scopes and that its owner can access the Figma file`;
}

/**
 * Parses the CLI's JSON output, or returns `undefined` if it did not emit any.
 *
 * @param {string} stdout - Raw stdout from the preview.
 * @returns {unknown|undefined} The parsed output, or `undefined`.
 */
function parseOutput (stdout) {
    if (!(stdout || '').trim()) return undefined;

    try {
        return JSON.parse(stdout);
    } catch {
        return undefined;
    }
}

/**
 * Counts how many of a preview's results rendered successfully. The `props` check
 * (`--inspect`) has no `success` field, so it reports zero of zero.
 *
 * @param {unknown} parsed - Parsed preview output.
 * @returns {{ failed: number, total: number }} Render tally.
 */
function countRenderFailures (parsed) {
    const rendered = Array.isArray(parsed)
        ? parsed.filter((entry) => entry && typeof entry.success === 'boolean')
        : [];

    return { failed: rendered.filter((entry) => !entry.success).length, total: rendered.length };
}

/**
 * Explains a preview in which nothing rendered at all. The CLI signals this only
 * through its exit code, but the JSON it printed first says exactly what went wrong —
 * so build the message from that instead of from the exit code.
 *
 * @param {unknown} parsed - Parsed preview output.
 * @returns {string|undefined} A message, or `undefined` if something did render.
 */
function describeTotalRenderFailure (parsed) {
    const { failed, total } = countRenderFailures(parsed);

    if (total === 0 || failed < total) return undefined;

    const parts = [`every render failed (${failed}/${total})`];
    const reasons = [...new Set(parsed.map((entry) => entry.error).filter(Boolean))];

    if (reasons.length > 0) {
        parts.push(reasons.slice(0, 3).join(' | ') + (reasons.length > 3 ? ` (+${reasons.length - 3} more)` : ''));
    }

    // The reason text already names the offending property, so add only what it does
    // not have: the set of properties the component actually exposes.
    const details = parsed.find((entry) => entry.errorDetails && entry.errorDetails.availableProperties);
    const available = details
        ? details.errorDetails.availableProperties
            .map((property) => (property && property.name) || property)
            .filter(Boolean)
        : [];

    if (available.length > 0) {
        parts.push(`available properties: ${available.join(', ')}`);
    }

    return parts.join(' — ');
}

/**
 * Runs `figma connect preview` against one built template file and returns its JSON
 * output, re-serialised so snapshots are formatted identically however the CLI emits it.
 *
 * @param {string} templateFile - Template path relative to the package root, as listed
 *                                in the manifest by `listTemplates`.
 * @param {string[]} flags - Preview flags for this check, as found in `CHECKS`.
 * @returns {string} Pretty-printed JSON output.
 * @throws {Error} If the template has not been built, the preview fails, or it
 *                 produces no parseable output.
 */
function runPreview (templateFile, flags) {
    // The manifest can name a template that the build has not produced, which the CLI
    // reports only as a generic "no files found to preview". Say what is actually wrong.
    if (!fs.existsSync(path.join(ROOT, templateFile))) {
        throw new Error(`${templateFile} has not been built — check the manifest entry and run \`yarn build:react\``);
    }

    // Keep request rate under Figma's limit between component previews.
    waitForPreviewSlot();

    // The CLI calls `process.exit(1)` right after printing its JSON when nothing
    // rendered. Through a pipe that write is asynchronous, so the exit cuts the output
    // off at the 64KB pipe buffer and leaves unparseable JSON. Writes to a file are
    // synchronous, so capture stdout in a temp file instead of a pipe.
    const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'pie-snapshot-'));
    const stdoutPath = path.join(tempDir, 'stdout.json');
    const stdoutFd = fs.openSync(stdoutPath, 'w');
    let result;
    let stdout;

    try {
        result = spawnSync(
            'yarn',
            ['figma', 'connect', 'preview', templateFile, '-c', CONFIG, ...flags, '--output', 'json'],
            {
                cwd: ROOT,
                encoding: 'utf8',
                env: previewEnv(),
                stdio: ['ignore', stdoutFd, 'pipe'],
            },
        );
    } finally {
        lastPreviewFinishedAt = Date.now();
        fs.closeSync(stdoutFd);
        stdout = fs.readFileSync(stdoutPath, 'utf8');
        fs.rmSync(tempDir, { recursive: true, force: true });
    }

    if (result.error) {
        throw result.error;
    }

    // Checked before the output is read: a preview that could not read property
    // definitions still prints valid JSON, but it is incomplete and must not be compared.
    const unreadableProperties = describeUnreadableProperties(result.stderr);

    if (unreadableProperties) {
        throw new Error(unreadableProperties);
    }

    // The CLI prints its JSON to stdout and its logging to stderr, then exits 1 if
    // nothing rendered. Read stdout first: on that path the exit code says only "it
    // failed", while the JSON says why, and stderr holds nothing but the preamble.
    const parsed = parseOutput(stdout);
    const totalFailure = parsed === undefined ? undefined : describeTotalRenderFailure(parsed);

    if (totalFailure) {
        throw new Error(totalFailure);
    }

    const diagnostics = filterMeaningfulCliOutput(result.stderr);

    if (parsed === undefined) {
        const detail = diagnostics ? `: ${diagnostics}` : '';

        throw new Error(`the Figma CLI produced no parseable JSON (exit ${result.status})${detail}`);
    }

    if (result.status !== 0) {
        throw new Error(`exit ${result.status}: ${diagnostics || 'no diagnostic output from the Figma CLI'}`);
    }

    return JSON.stringify(stripRedundantFields(parsed), null, 2);
}

module.exports = {
    CHECKS,
    ROOT,
    SNAPSHOTS_DIR,
    countRenderFailures,
    listTemplates,
    runPreview,
    snapshotPathFor,
    stripRedundantFields,
};
