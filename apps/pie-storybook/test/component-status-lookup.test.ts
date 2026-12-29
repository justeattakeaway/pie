import {
    describe, it, expect,
} from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { sanitize } from 'storybook/internal/csf';
import {
    componentStatuses,
    getComponentStatus,
    getStatusVariant,
} from '../data/component-status-lookup';

const storiesDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'stories');

const findStoryFiles = (dir: string): string[] => readdirSync(dir, { withFileTypes: true })
    .flatMap((entry) => {
        if (entry.isDirectory()) {
            // Test stories are not part of the published Storybook.
            return entry.name === 'testing' ? [] : findStoryFiles(join(dir, entry.name));
        }

        return entry.name.endsWith('.stories.ts') ? [join(dir, entry.name)] : [];
    });

type ComponentStory = { file: string; title: string; component: string };

// Every "Components/<Name>" story whose meta declares a component. The title drives the
// sidebar entry, so a rename that no longer matches the package name should fail here.
const componentStories: ComponentStory[] = findStoryFiles(storiesDir)
    .flatMap((file) => {
        const contents = readFileSync(file, 'utf8');
        const title = contents.match(/title:\s*['"`]([^'"`]+)['"`]/)?.[1];
        const component = contents.match(/component:\s*['"`]([^'"`]+)['"`]/)?.[1];

        return title?.startsWith('Components/') && component ? [{ file, title, component }] : [];
    });

const componentStoryCases = componentStories
    .map(({ title, component }): [string, string] => [title, component]);

describe('component status sidebar tags', () => {
    it('should find component stories to check', () => {
        // Guards against a vacuous pass if the stories can no longer be parsed.
        expect(componentStories.length).toBeGreaterThan(0);
    });

    it.each(componentStoryCases)('should resolve "%s" to %s', (title, component) => {
        const topLevelName = title.split('/').at(1) ?? title;
        const id = `components-${sanitize(topLevelName)}`;

        expect(componentStatuses[component]).toBeDefined();
        expect(getComponentStatus({ id, parent: 'components' })).toBe(componentStatuses[component]);
    });

    it('should have a tag variant for every status', () => {
        Object.values(componentStatuses).forEach((status) => {
            expect(getStatusVariant(status)).toBeDefined();
        });
    });

    it('should only tag top-level component entries', () => {
        expect(getComponentStatus({ id: 'components-text-input', parent: 'components' }))
            .toBe(componentStatuses['pie-text-input']);

        // A nested group (e.g. Button > CSS Only) is not a component.
        expect(getComponentStatus({ id: 'components-button-css-only', parent: 'components-button' }))
            .toBeUndefined();

        // The "Component statuses" documentation page has no status of its own.
        expect(getComponentStatus({ id: 'components-component-statuses', parent: 'components' }))
            .toBeUndefined();
    });
});
