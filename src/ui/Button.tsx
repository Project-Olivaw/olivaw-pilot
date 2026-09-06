import type { ReactNode } from 'react';
import { Pressable, View, type ViewStyle } from 'react-native';

import { tapFeedback } from '@/lib/haptics';
import { useTheme } from './ThemeProvider';
import { Text } from './Text';

export function Button({
  label,
  onPress,
  tone = 'accent',
  icon,
  disabled,
  style,
  size = 'md',
}: {
  label: string;
  onPress: () => void;
  tone?: 'accent' | 'ghost' | 'danger' | 'good';
  icon?: ReactNode;
  disabled?: boolean;
  style?: ViewStyle;
  size?: 'md' | 'lg';
}) {
  const t = useTheme();
  const c = t.colors;
  const look = {
    accent: { bg: c.accent, fg: c.accentInk, border: c.accent },
    ghost: { bg: 'transparent', fg: c.text, border: c.border },
    danger: { bg: c.badDim, fg: c.bad, border: c.bad },
    good: { bg: c.goodDim, fg: c.good, border: c.good },
  }[tone];
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={() => {
        tapFeedback();
        onPress();
      }}
      style={({ pressed }) => [
        {
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: t.spacing.sm,
          minHeight: size === 'lg' ? 58 : t.sizes.tap + 4,
          paddingHorizontal: t.spacing.xl,
          borderRadius: t.radii.pill,
          backgroundColor: look.bg,
          borderWidth: t.sizes.line,
          borderColor: look.border,
          opacity: disabled ? 0.45 : pressed ? 0.85 : 1,
          transform: [{ scale: pressed ? 0.98 : 1 }],
        },
        tone === 'accent' && !disabled ? t.shadows.glowAccent : null,
        style,
      ]}
    >
      {icon && <View>{icon}</View>}
      <Text variant="button" style={{ color: look.fg }}>
        {label}
      </Text>
    </Pressable>
  );
}
