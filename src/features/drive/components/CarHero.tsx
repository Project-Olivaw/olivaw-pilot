// The car, top-down, in the same language as the dashboard's map marker. Tilts with steering,
// lifts with throttle, wheels tint with duty.

import { useEffect } from 'react';
import Svg, { Circle, G, Rect } from 'react-native-svg';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

import { useTheme } from '@/ui/ThemeProvider';

export function CarHero({ left, right, size = 180, live = false }: { left: number; right: number; size?: number; live?: boolean }) {
  const t = useTheme();
  const rot = useSharedValue(0);
  const lift = useSharedValue(0);
  useEffect(() => {
    rot.value = withSpring(((right - left) / 2000) * 14, t.motion.springSoft);
    lift.value = withSpring(-((left + right) / 2000) * 10, t.motion.springSoft);
  }, [left, right, rot, lift, t.motion.springSoft]);
  const style = useAnimatedStyle(() => ({ transform: [{ translateY: lift.value }, { rotate: `${rot.value}deg` }] }));
  const wheel = (duty: number) => (Math.abs(duty) > 20 ? t.colors.accent : t.colors.borderStrong);
  return (
    <Animated.View style={[{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }, style]}>
      <Svg width={size} height={size} viewBox="0 0 120 120">
        {live && <Circle cx="60" cy="60" r="52" fill="none" stroke={t.colors.accent} strokeOpacity={0.25} strokeWidth="1.5" />}
        <G>
          <Rect x="20" y="30" width="12" height="22" rx="4" fill={wheel(left)} />
          <Rect x="20" y="68" width="12" height="22" rx="4" fill={wheel(left)} />
          <Rect x="88" y="30" width="12" height="22" rx="4" fill={wheel(right)} />
          <Rect x="88" y="68" width="12" height="22" rx="4" fill={wheel(right)} />
          <Rect x="30" y="24" width="60" height="72" rx="16" fill={t.colors.accent} />
          <Rect x="44" y="34" width="32" height="26" rx="8" fill={t.colors.surface} />
          <Circle cx="60" cy="78" r="7" fill={t.colors.surface} />
        </G>
      </Svg>
    </Animated.View>
  );
}
