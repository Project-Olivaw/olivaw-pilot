import type { ReactNode } from 'react';
import { View, type ViewStyle } from 'react-native';

import { useTheme } from './ThemeProvider';
import { Text } from './Text';

/** A panel. `glass` uses the translucent fill for panels floating over the hero grid. */
export function Card({ title, right, children, style, glass = false, padded = true }: { title?: string; right?: ReactNode; children: ReactNode; style?: ViewStyle; glass?: boolean; padded?: boolean }) {
  const t = useTheme();
  return (
    <View
      style={[
        {
          backgroundColor: glass ? t.colors.glass : t.colors.surface,
          borderRadius: t.radii.panel,
          padding: padded ? t.spacing.lg : 0,
          borderWidth: t.sizes.line,
          borderColor: t.colors.border,
        },
        t.shadows.panel,
        style,
      ]}
    >
      {(title || right) && (
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: t.spacing.md, paddingHorizontal: padded ? 0 : t.spacing.lg, paddingTop: padded ? 0 : t.spacing.lg }}>
          <Text variant="heading">{title}</Text>
          {right}
        </View>
      )}
      {children}
    </View>
  );
}

export function Divider() {
  const t = useTheme();
  return <View style={{ height: t.sizes.line, backgroundColor: t.colors.border, marginVertical: t.spacing.md }} />;
}
