import type { ReactNode } from 'react';
import { Pressable, View, type ViewStyle } from 'react-native';

import { tapFeedback } from '@/lib/haptics';
import { useTheme } from './ThemeProvider';
import { Text } from './Text';

export function Button({ label, onPress, tone = 'primary', icon, disabled, style, size = 'md' }: { label: string; onPress: () => void; tone?: 'primary' | 'quiet' | 'danger' | 'good'; icon?: ReactNode; disabled?: boolean; style?: ViewStyle; size?: 'md' | 'lg' }) {
  const t = useTheme();
  const c = t.colors;
  const look = {
    primary: { bg: c.text, fg: c.textInverse, border: c.text },
    quiet: { bg: c.surface, fg: c.text, border: c.border },
    danger: { bg: c.bad, fg: '#FFFFFF', border: c.bad },
    good: { bg: c.good, fg: '#FFFFFF', border: c.good },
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
          minHeight: size === 'lg' ? 54 : t.sizes.tap,
          paddingHorizontal: t.spacing.xl,
          borderRadius: t.radii.control,
          backgroundColor: look.bg,
          borderWidth: t.sizes.line,
          borderColor: look.border,
          opacity: disabled ? 0.4 : 1,
          transform: [{ translateY: pressed ? 1 : 0 }],
        },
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
