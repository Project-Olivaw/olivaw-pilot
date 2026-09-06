import { View } from 'react-native';

import { useTheme } from './ThemeProvider';
import { Label, Text } from './Text';
import type { ColorToken } from './theme';

export function StatTile({ label, value, unit, color = 'text' }: { label: string; value: string; unit?: string; color?: ColorToken }) {
  const t = useTheme();
  return (
    <View style={{ flex: 1, backgroundColor: t.colors.surfaceAlt, borderRadius: t.radii.control, paddingVertical: t.spacing.sm + 2, paddingHorizontal: t.spacing.md, gap: 2, borderWidth: t.sizes.line, borderColor: t.colors.border }}>
      <Label>{label}</Label>
      <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 3 }}>
        <Text variant="numeral" color={color} style={{ fontSize: 18, lineHeight: 22 }}>
          {value}
        </Text>
        {unit ? <Label>{unit}</Label> : null}
      </View>
    </View>
  );
}
