import type { ReactNode } from 'react';
import { ScrollView, View, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from './ThemeProvider';
import { Text } from './Text';

export function Screen({ children, title, subtitle, action, scroll = true, footer, style }: { children: ReactNode; title?: string; subtitle?: string; action?: ReactNode; scroll?: boolean; footer?: ReactNode; style?: ViewStyle }) {
  const t = useTheme();
  const insets = useSafeAreaInsets();
  const header =
    title || action ? (
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: t.spacing.lg }}>
        <View>
          {title ? <Text variant="title">{title}</Text> : null}
          {subtitle ? (
            <Text variant="bodySmall" color="textFaint" style={{ marginTop: 2 }}>
              {subtitle}
            </Text>
          ) : null}
        </View>
        {action}
      </View>
    ) : null;
  const pad = { paddingHorizontal: t.spacing.lg, paddingTop: insets.top + t.spacing.md };
  return (
    <View style={[{ flex: 1, backgroundColor: t.colors.bg }, style]}>
      {scroll ? (
        <ScrollView contentContainerStyle={[pad, { paddingBottom: insets.bottom + t.spacing.xxl, gap: t.spacing.md }]} showsVerticalScrollIndicator={false}>
          {header}
          {children}
        </ScrollView>
      ) : (
        <View style={[pad, { flex: 1, gap: t.spacing.md, paddingBottom: insets.bottom + t.spacing.md }]}>
          {header}
          {children}
        </View>
      )}
      {footer && <View style={{ paddingHorizontal: t.spacing.lg, paddingBottom: insets.bottom + t.spacing.md }}>{footer}</View>}
    </View>
  );
}
