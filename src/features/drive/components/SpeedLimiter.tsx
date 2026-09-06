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
      <View style={{ flexDirection: 'row', gap: t.spacing.xs }}>
        {STEPS.map((s) => {
          const on = s <= value + 1e-6;
          return (
            <Pressable
              key={s}
              onPress={() => onChange(s)}
              style={{
                flex: 1,
                height: 30,
                borderRadius: t.radii.sm,
                backgroundColor: on ? t.colors.accent : t.colors.surfaceAlt,
                opacity: on ? 0.55 + 0.45 * s : 1,
              }}
            />
          );
        })}
      </View>
    </View>
  );
}
