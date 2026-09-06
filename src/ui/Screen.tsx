import { LinearGradient } from 'expo-linear-gradient';
import type { ReactNode } from 'react';
import { ScrollView, View, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from './ThemeProvider';
import { Label, Text } from './Text';

export function Screen({
  children,
  title,
  eyebrow,
  action,
  scroll = true,
  glow = false,
  footer,
  style,
}: {
  children: ReactNode;
  title?: string;
  eyebrow?: string;
  action?: ReactNode;
  scroll?: boolean;
  glow?: boolean;
  footer?: ReactNode;
  style?: ViewStyle;
}) {
  const t = useTheme();
  const insets = useSafeAreaInsets();
  const header =
    title || eyebrow || action ? (
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          marginBottom: t.spacing.lg,
        }}
      >
        <View>
          {eyebrow ? <Label>{eyebrow}</Label> : null}
          {title ? <Text variant="title">{title}</Text> : null}
        </View>
        {action}
      </View>
    ) : null;
  const pad = { paddingHorizontal: t.spacing.lg, paddingTop: insets.top + t.spacing.md };
  const body = (
    <>
      {header}
      {children}
    </>
  );
  return (
    <View style={[{ flex: 1, backgroundColor: t.colors.bg }, style]}>
      {glow && (
        <LinearGradient
          colors={[t.colors.accentDim, t.colors.bg]}
          style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 320 }}
        />
      )}
      {scroll ? (
        <ScrollView
          contentContainerStyle={[pad, { paddingBottom: insets.bottom + t.spacing.xxl, gap: t.spacing.md }]}
          showsVerticalScrollIndicator={false}
        >
          {body}
        </ScrollView>
      ) : (
        <View style={[pad, { flex: 1, gap: t.spacing.md, paddingBottom: insets.bottom + t.spacing.md }]}>{body}</View>
      )}
      {footer && (
        <View style={{ paddingHorizontal: t.spacing.lg, paddingBottom: insets.bottom + t.spacing.md }}>{footer}</View>
      )}
    </View>
  );
}
