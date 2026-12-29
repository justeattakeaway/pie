const {
    fetchWithRetry,
    parseRetryAfterMs,
    retryDelayMs,
} = require('../fetch-retry');

function mockResponse (status, headers = {}) {
    return {
        status,
        headers: new Headers(headers),
        body: {
            cancel: () => Promise.resolve(),
        },
    };
}

describe('parseRetryAfterMs', () => {
    it('should parse seconds', () => {
        expect(parseRetryAfterMs('2')).toBe(2000);
    });

    it('should parse HTTP dates', () => {
        const now = Date.UTC(2026, 0, 1, 12, 0, 0);

        expect(parseRetryAfterMs('Thu, 01 Jan 2026 12:00:03 GMT', now)).toBe(3000);
    });

    it('should return undefined for invalid values', () => {
        expect(parseRetryAfterMs('not-a-date')).toBeUndefined();
        expect(parseRetryAfterMs(undefined)).toBeUndefined();
    });
});

describe('retryDelayMs', () => {
    it('should use Retry-After when present', () => {
        expect(retryDelayMs(mockResponse(429, { 'retry-after': '2' }), 0)).toBe(2000);
    });

    it('should fall back to exponential backoff', () => {
        expect(retryDelayMs(mockResponse(429), 0)).toBe(1000);
        expect(retryDelayMs(mockResponse(429), 1)).toBe(2000);
        expect(retryDelayMs(mockResponse(429), 2)).toBe(4000);
    });

    it('should cap the delay', () => {
        expect(retryDelayMs(mockResponse(429, { 'retry-after': '120' }), 0)).toBe(30000);
    });
});

describe('fetchWithRetry', () => {
    it('should not retry successful responses', async () => {
        let calls = 0;
        const sleeps = [];
        const fetchImpl = async () => {
            calls += 1;
            return mockResponse(200);
        };

        const response = await fetchWithRetry(fetchImpl, 'https://example.test', {}, {
            sleep: async (ms) => { sleeps.push(ms); },
        });

        expect(response.status).toBe(200);
        expect(calls).toBe(1);
        expect(sleeps).toEqual([]);
    });

    it('should retry 429 responses using Retry-After', async () => {
        const responses = [
            mockResponse(429, { 'retry-after': '3' }),
            mockResponse(200),
        ];
        const sleeps = [];

        const response = await fetchWithRetry(async () => responses.shift(), 'https://example.test', {}, {
            sleep: async (ms) => { sleeps.push(ms); },
        });

        expect(response.status).toBe(200);
        expect(sleeps).toEqual([3000]);
    });

    it('should retry with exponential backoff until success', async () => {
        const responses = [
            mockResponse(429),
            mockResponse(429),
            mockResponse(200),
        ];
        const sleeps = [];

        const response = await fetchWithRetry(async () => responses.shift(), 'https://example.test', {}, {
            sleep: async (ms) => { sleeps.push(ms); },
        });

        expect(response.status).toBe(200);
        expect(sleeps).toEqual([1000, 2000]);
    });

    it('should stop after the maximum number of retries', async () => {
        let calls = 0;
        const sleeps = [];

        const response = await fetchWithRetry(async () => {
            calls += 1;
            return mockResponse(429);
        }, 'https://example.test', {}, {
            maxRetries: 2,
            sleep: async (ms) => { sleeps.push(ms); },
        });

        expect(response.status).toBe(429);
        expect(calls).toBe(3);
        expect(sleeps).toEqual([1000, 2000]);
    });
});
