import type { ReactNode } from 'react';
import { View } from 'react-native';

import { useTheme } from './ThemeProvider';
import { Text } from './Text';

export type Tone = 'neutral' | 'good' | 'warn' | 'bad' | 'accent';

/** Small status chip. `live` adds the one semantic dot: real state only. */
export function Chip({ tone = 'neutral', children, live, icon }: { tone?: Tone; children: ReactNode; live?: boolean; icon?: ReactNode }) {
  const t = useTheme();
  const c = t.colors;
  const map = {
    neutral: { bg: c.surfaceAlt, fg: c.textMuted, border: c.border },
    good: { bg: c.goodSoft, fg: c.good, border: c.goodSoft },
    warn: { bg: c.warnSoft, fg: c.warn, border: c.warnSoft },
    bad: { bg: c.badSoft, fg: c.bad, border: c.badSoft },
    accent: { bg: c.accentSoft, fg: c.accentText, border: c.accentSoft },
  }[tone];
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        height: 26,
        backgroundColor: map.bg,
        borderRadius: t.radii.pill,
        paddingHorizontal: t.spacing.md,
        borderWidth: t.sizes.line,
        borderColor: map.border,
      }}
    >
      {live && <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: map.fg }} />}
      {icon}
      <Text variant="label" style={{ color: map.fg }}>
        {children}
      </Text>
    </View>
  );
}
