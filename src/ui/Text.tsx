import { Text as RNText, type TextProps as RNTextProps, type TextStyle } from 'react-native';

import { useTheme } from './ThemeProvider';
import type { ColorToken, Theme } from './theme';

type Variant = keyof Theme['typography'];

export type TextProps = RNTextProps & {
  variant?: Variant;
  color?: ColorToken;
  align?: TextStyle['textAlign'];
};

export function Text({ variant = 'body', color = 'text', align, style, ...rest }: TextProps) {
  const t = useTheme();
  return (
    <RNText
      {...rest}
      style={[t.typography[variant], { color: t.colors[color], textAlign: align }, style]}
    />
  );
}

/** Small uppercase tracking label. */
export function Label(props: Omit<TextProps, 'variant'>) {
  return <Text variant="label" color="textFaint" {...props} style={[{ textTransform: 'uppercase' }, props.style]} />;
}
