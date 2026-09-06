// The car glyph: tilts with throttle, wheels tint with duty. Pure SVG so it has no asset.

import { useEffect } from 'react';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

import { useTheme } from '@/ui/ThemeProvider';

export function CarHero({ left, right, size = 180 }: { left: number; right: number; size?: number }) {
  const t = useTheme();
  const rot = useSharedValue(0);
  const lift = useSharedValue(0);
  useEffect(() => {
    const turn = (right - left) / 2000; // -1..1
    const throttle = (left + right) / 2000;
    rot.value = withSpring(turn * 14, t.motion.springSoft);
    lift.value = withSpring(-throttle * 10, t.motion.springSoft);
  }, [left, right, rot, lift, t.motion.springSoft]);
  const style = useAnimatedStyle(() => ({
    transform: [{ translateY: lift.value }, { rotate: `${rot.value}deg` }],
  }));
  const wheel = (duty: number) => `rgba(232,132,58,${0.25 + 0.75 * Math.min(1, Math.abs(duty) / 1000)})`;
  return (
    <Animated.View style={[{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }, style]}>
      <Svg width={size} height={size} viewBox="0 0 120 120">
        <Circle cx="60" cy="62" r="46" fill={t.colors.accentDim} opacity={0.6} />
        <G>
          <Rect x="22" y="30" width="14" height="24" rx="4" fill={wheel(left)} />
          <Rect x="22" y="66" width="14" height="24" rx="4" fill={wheel(left)} />
          <Rect x="84" y="30" width="14" height="24" rx="4" fill={wheel(right)} />
          <Rect x="84" y="66" width="14" height="24" rx="4" fill={wheel(right)} />
          <Rect x="34" y="26" width="52" height="68" rx="12" fill={t.colors.text} />
          <Rect x="42" y="36" width="36" height="20" rx="6" fill={t.colors.surface} />
          <Path d="M60 10 L70 26 L50 26 Z" fill={t.colors.accent} />
          <Circle cx="60" cy="72" r="9" fill={t.colors.accent} />
          <Circle cx="60" cy="72" r="4" fill={t.colors.surface} />
        </G>
      </Svg>
    </Animated.View>
  );
}
