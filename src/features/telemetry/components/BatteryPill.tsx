import { View } from 'react-native';

import { useTheme } from '@/ui/ThemeProvider';
import { Text } from '@/ui/Text';

export function BatteryPill({ pct, mv }: { pct: number | null; mv: number | null }) {
  const t = useTheme();
  const level = pct ?? 0;
  const color = pct === null ? t.colors.textFaint : level > 40 ? t.colors.good : level > 15 ? t.colors.warn : t.colors.bad;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: t.spacing.sm, backgroundColor: t.colors.glass, borderRadius: t.radii.pill, paddingHorizontal: t.spacing.md, height: 30, borderWidth: t.sizes.line, borderColor: t.colors.border }}>
      <View style={{ width: 20, height: 10, borderRadius: 3, borderWidth: 1.5, borderColor: color, padding: 1.5, justifyContent: 'center' }}>
        <View style={{ height: '100%', width: `${Math.max(6, level)}%`, backgroundColor: color, borderRadius: 1 }} />
      </View>
      <Text variant="mono" style={{ color }}>
        {pct === null ? 'n/a' : `${pct}%`}
      </Text>
      {mv !== null && (
        <Text variant="mono" color="textFaint">
          {(mv / 1000).toFixed(1)} V
        </Text>
      )}
    </View>
  );
}
