import { describe, it, expect } from 'vitest';
import { countWords, normalizeWhitespace } from '@/lib/wordCount';
import { SAMPLE_TEXTS } from '@/lib/sampleTexts';

describe('client wordCount utility', () => {
  it('returns 0 for empty or whitespace-only text', () => {
    expect(countWords('')).toBe(0);
    expect(countWords('   \n\t ')).toBe(0);
  });

  it('counts words identically to server wordCount logic', () => {
    expect(countWords('  one   two\nthree\tfour  ')).toBe(4);
    expect(normalizeWhitespace('  one\n\n  two   three ')).toBe('one two three');
  });

  it('provides 10 sample texts each between 160 and 240 words', () => {
    expect(SAMPLE_TEXTS).toHaveLength(10);
    for (const sample of SAMPLE_TEXTS) {
      const wc = countWords(sample);
      expect(wc).toBeGreaterThanOrEqual(160);
      expect(wc).toBeLessThanOrEqual(240);
    }
  });
});
