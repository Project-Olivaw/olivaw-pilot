import { describe, expect, it } from 'vitest';
import { contrastRatio } from './contrast';
import { darkTheme, lightTheme, type Theme } from './theme';

/** Every text-on-surface pairing the kit renders, in both schemes. */
function pairings(t: Theme): [string, string, string, number][] {
  const c = t.colors;
  return [
    ['text on bg', c.text, c.bg, 4.5],
    ['text on surface', c.text, c.surface, 4.5],
    ['textMuted on surface', c.textMuted, c.surface, 4.5],
    ['textFaint on surface (labels)', c.textFaint, c.surface, 3],
    ['accentInk on accent', c.accentInk, c.accent, 4.5],
    ['accent on bg', c.accent, c.bg, 3],
    ['good on bg', c.good, c.bg, 3],
    ['warn on bg', c.warn, c.bg, 3],
    ['bad on bg', c.bad, c.bg, 3],
    ['textInverse on accent', c.textInverse, c.accent, 3],
  ];
}

describe('theme contrast', () => {
  for (const theme of [darkTheme, lightTheme]) {
    describe(theme.scheme, () => {
      for (const [name, fg, bg, min] of pairings(theme)) {
        it(`${name} ≥ ${min}:1`, () => {
          expect(contrastRatio(fg, bg)).toBeGreaterThanOrEqual(min);
        });
      }
    });
  }
  it('both schemes expose the same token keys', () => {
    expect(Object.keys(darkTheme.colors).sort()).toEqual(Object.keys(lightTheme.colors).sort());
  });
});
