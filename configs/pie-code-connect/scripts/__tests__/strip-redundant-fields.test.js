const { stripRedundantFields } = require('../snapshot-utils');

describe('stripRedundantFields', () => {
    it('should remove batchTemplateFilePath from each entry in an array', () => {
        const input = [
            { nodeId: '1:2', batchTemplateFilePath: '/Users/someone/dist/a.js', success: true },
            { nodeId: '3:4', batchTemplateFilePath: '/Users/someone/dist/a.js', success: true },
        ];

        expect(stripRedundantFields(input)).toEqual([
            { nodeId: '1:2', success: true },
            { nodeId: '3:4', success: true },
        ]);
    });

    it('should preserve every other field', () => {
        const input = { nodeId: '1:2', snippet: '<PieButton>', batchTemplateFilePath: '/tmp/a.js' };

        expect(stripRedundantFields(input)).toEqual({ nodeId: '1:2', snippet: '<PieButton>' });
    });

    it('should remove the field wherever it is nested', () => {
        const input = { errorDetails: { batchTemplateFilePath: '/tmp/a.js', availableProperties: [] } };

        expect(stripRedundantFields(input)).toEqual({ errorDetails: { availableProperties: [] } });
    });

    it('should leave the input untouched', () => {
        const input = { batchTemplateFilePath: '/tmp/a.js' };

        stripRedundantFields(input);

        expect(input).toEqual({ batchTemplateFilePath: '/tmp/a.js' });
    });

    it('should return primitives unchanged', () => {
        expect(stripRedundantFields('pie-button')).toBe('pie-button');
        expect(stripRedundantFields(42)).toBe(42);
        expect(stripRedundantFields(null)).toBeNull();
    });
});
