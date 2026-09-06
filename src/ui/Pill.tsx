import type { ReactNode } from 'react';
import { View } from 'react-native';

import { useTheme } from './ThemeProvider';
import { Text } from './Text';

export type Tone = 'neutral' | 'good' | 'warn' | 'bad' | 'accent';

export function Pill({ tone = 'neutral', children, dot }: { tone?: Tone; children: ReactNode; dot?: boolean }) {
  const t = useTheme();
  const c = t.colors;
  const map = {
    neutral: { bg: c.surfaceAlt, fg: c.textMuted },
    good: { bg: c.goodDim, fg: c.good },
    warn: { bg: c.warnDim, fg: c.warn },
    bad: { bg: c.badDim, fg: c.bad },
    accent: { bg: c.accentDim, fg: c.accent },
  }[tone];
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: t.spacing.xs + 2,
        backgroundColor: map.bg,
        borderRadius: t.radii.pill,
        paddingHorizontal: t.spacing.md,
        paddingVertical: t.spacing.xs + 2,
      }}
    >
      {dot && <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: map.fg }} />}
      <Text variant="bodySmall" style={{ color: map.fg, fontFamily: t.fonts.body }}>
        {children}
      </Text>
    </View>
  );
}
