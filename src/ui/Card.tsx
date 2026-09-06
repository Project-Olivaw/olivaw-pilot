import type { ReactNode } from 'react';
import { View, type ViewStyle } from 'react-native';

import { useTheme } from './ThemeProvider';
import { Label } from './Text';

export function Card({
  title,
  right,
  children,
  style,
  tone = 'surface',
}: {
  title?: string;
  right?: ReactNode;
  children: ReactNode;
  style?: ViewStyle;
  tone?: 'surface' | 'surfaceAlt';
}) {
  const t = useTheme();
  return (
    <View
      style={[
        {
          backgroundColor: t.colors[tone],
          borderRadius: t.radii.lg,
          padding: t.spacing.lg,
          borderWidth: t.sizes.line,
          borderColor: t.colors.hairline,
        },
        t.shadows.card,
        style,
      ]}
    >
      {(title || right) && (
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: t.spacing.md,
          }}
        >
          <Label>{title}</Label>
          {right}
        </View>
      )}
      {children}
    </View>
  );
}
