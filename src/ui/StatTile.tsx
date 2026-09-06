import { View } from 'react-native';

import { useTheme } from './ThemeProvider';
import { Label, Text } from './Text';
import type { ColorToken } from './theme';

export function StatTile({ label, value, unit, color = 'text' }: { label: string; value: string; unit?: string; color?: ColorToken }) {
  const t = useTheme();
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: t.colors.surfaceAlt,
        borderRadius: t.radii.md,
        paddingVertical: t.spacing.md,
        paddingHorizontal: t.spacing.md,
        gap: t.spacing.xs,
      }}
    >
      <Label>{label}</Label>
      <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: t.spacing.xs }}>
        <Text variant="numeral" color={color} style={{ fontSize: 22, lineHeight: 26 }}>
          {value}
        </Text>
        {unit ? (
          <Text variant="bodySmall" color="textFaint">
            {unit}
          </Text>
        ) : null}
      </View>
    </View>
  );
}
