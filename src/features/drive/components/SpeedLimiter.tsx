import { Pressable, View } from 'react-native';

import { useTheme } from '@/ui/ThemeProvider';
import { Label, Text } from '@/ui/Text';

const STEPS = [0.3, 0.5, 0.7, 0.85, 1] as const;

/** Phone-side speed limit as five detents; the car's own duty cap applies on top. */
export function SpeedLimiter({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const t = useTheme();
  return (
    <View style={{ gap: t.spacing.sm }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <Label>Speed</Label>
        <Text variant="mono" color="textMuted">
          {Math.round(value * 100)}%
        </Text>
      </View>
      <View style={{ flexDirection: 'row', gap: 4 }}>
        {STEPS.map((s) => {
          const on = s <= value + 1e-6;
          return <Pressable key={s} accessibilityLabel={`${Math.round(s * 100)} percent`} onPress={() => onChange(s)} style={{ flex: 1, height: 28, borderRadius: 6, backgroundColor: on ? t.colors.accent : t.colors.surfaceAlt, borderWidth: t.sizes.line, borderColor: on ? t.colors.accent : t.colors.border, opacity: on ? 0.6 + 0.4 * s : 1 }} />;
        })}
      </View>
    </View>
  );
}
