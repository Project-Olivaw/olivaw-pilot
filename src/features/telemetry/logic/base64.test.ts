import { describe, expect, it } from 'vitest';
import { asciiToBase64, fromBase64, toBase64 } from './base64';

describe('base64', () => {
  it('round-trips bytes of every length mod 3', () => {
    for (const bytes of [[], [1], [1, 2], [1, 2, 3], [255, 0, 128, 7]]) {
      expect(Array.from(fromBase64(toBase64(bytes)))).toEqual(bytes);
    }
  });
  it('matches the standard encoding', () => {
    expect(asciiToBase64('500,-250\n')).toBe('NTAwLC0yNTAK');
    expect(Array.from(fromBase64('AQID'))).toEqual([1, 2, 3]);
  });
});
