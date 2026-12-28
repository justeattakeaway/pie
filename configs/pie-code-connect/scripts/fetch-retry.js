const MAX_RETRIES = 5;
const BASE_RETRY_DELAY_MS = 1000;
const MAX_RETRY_DELAY_MS = 30000;

/**
 * Parses a Retry-After header value into milliseconds.
 *
 * The header may be either a number of seconds or an HTTP date.
 *
 * @param {string|null|undefined} value - Raw Retry-After header value.
 * @param {number} [now] - Current timestamp, used for HTTP dates.
 * @returns {number|undefined} Delay in milliseconds, or `undefined` if invalid.
 */
function parseRetryAfterMs (value, now = Date.now()) {
    if (!value) return undefined;

    const seconds = Number(value);

    if (Number.isFinite(seconds) && seconds >= 0) {
        return seconds * 1000;
    }

    const time = Date.parse(value);

    if (!Number.isNaN(time)) {
        return Math.max(0, time - now);
    }

    return undefined;
}

/**
 * Calculates how long to wait before retrying a 429 response.
 *
 * Uses Retry-After when Figma provides one, otherwise exponential backoff.
 *
 * @param {Response} response - The 429 response.
 * @param {number} attempt - Retry attempt, starting at 0.
 * @returns {number} Delay in milliseconds.
 */
function retryDelayMs (response, attempt) {
    const headerDelay = parseRetryAfterMs(response.headers?.get?.('retry-after'));

    if (headerDelay !== undefined) {
        return Math.min(headerDelay, MAX_RETRY_DELAY_MS);
    }

    return Math.min(BASE_RETRY_DELAY_MS * (2 ** attempt), MAX_RETRY_DELAY_MS);
}

function sleep (ms) {
    return new Promise((resolve) => {
        setTimeout(resolve, ms);
    });
}

/**
 * Wraps a fetch implementation so Figma API 429 responses are retried with backoff.
 *
 * @param {Function} fetchImpl - The original fetch implementation.
 * @param {RequestInfo|URL} input - Fetch URL/request.
 * @param {RequestInit} [init] - Fetch options.
 * @param {object} [options] - Retry configuration.
 * @param {number} [options.maxRetries] - Maximum number of retries.
 * @param {Function} [options.sleep] - Wait function, injectable for tests.
 * @param {Function} [options.onRetry] - Called with retry details before waiting.
 * @returns {Promise<Response>} The final response.
 */
function fetchWithRetry (fetchImpl, input, init, options = {}) {
    const maxRetries = options.maxRetries ?? MAX_RETRIES;
    const wait = options.sleep ?? sleep;
    const onRetry = options.onRetry ?? (() => undefined);

    async function attemptFetch (attempt) {
        const response = await fetchImpl(input, init);

        if (response.status !== 429 || attempt >= maxRetries) {
            return response;
        }

        try {
            await response.body?.cancel?.();
        } catch {
            // Ignore errors while discarding the rate-limited response body.
        }

        const delay = retryDelayMs(response, attempt);
        const nextAttempt = attempt + 1;
        onRetry({ attempt: nextAttempt, maxRetries, delay });
        await wait(delay);
        return attemptFetch(nextAttempt);
    }

    return attemptFetch(0);
}

/**
 * Installs the fetch retry wrapper on the current process's global fetch.
 */
function installFetchRetry () {
    if (typeof global.fetch !== 'function' || global.fetch.__pieRetryWrapped) {
        return;
    }

    const originalFetch = global.fetch.bind(global);
    const wrappedFetch = (input, init) => fetchWithRetry(originalFetch, input, init, {
        onRetry: ({ attempt, maxRetries, delay }) => {
            const seconds = Math.ceil(delay / 1000);
            console.error(`Figma API rate limited (429); retrying in ${seconds}s (attempt ${attempt}/${maxRetries})`);
        },
    });

    wrappedFetch.__pieRetryWrapped = true;
    global.fetch = wrappedFetch;
}

module.exports = {
    MAX_RETRIES,
    fetchWithRetry,
    installFetchRetry,
    parseRetryAfterMs,
    retryDelayMs,
};
