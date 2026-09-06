import { View } from 'react-native';

import { useTheme } from '@/ui/ThemeProvider';
import { Text } from '@/ui/Text';

export function BatteryPill({ pct, mv }: { pct: number | null; mv: number | null }) {
  const t = useTheme();
  const level = pct ?? 0;
  const color = pct === null ? t.colors.textFaint : level > 40 ? t.colors.good : level > 15 ? t.colors.warn : t.colors.bad;
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: t.spacing.sm,
        backgroundColor: t.colors.surface,
        borderRadius: t.radii.pill,
        paddingHorizontal: t.spacing.md,
        paddingVertical: t.spacing.sm,
        borderWidth: t.sizes.line,
        borderColor: t.colors.hairline,
      }}
    >
      <View style={{ width: 22, height: 11, borderRadius: 3, borderWidth: 1.5, borderColor: color, padding: 1.5, justifyContent: 'center' }}>
        <View style={{ height: '100%', width: `${Math.max(4, level)}%`, backgroundColor: color, borderRadius: 1 }} />
      </View>
      <Text variant="mono" style={{ color }}>
        {pct === null ? '—' : `${pct}%`}
      </Text>
      {mv !== null && (
        <Text variant="mono" color="textFaint">
          {(mv / 1000).toFixed(1)}V
        </Text>
      )}
    </View>
  );
}
