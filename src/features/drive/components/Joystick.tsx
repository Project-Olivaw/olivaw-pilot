// 2-axis joystick: reports (x, y) in [-1, 1], springs back to centre on release.

import { useCallback } from 'react';
import { View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { runOnJS, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import Svg, { Circle, Line } from 'react-native-svg';

import { useTheme } from '@/ui/ThemeProvider';

export function Joystick({ size, disabled, onChange }: { size: number; disabled?: boolean; onChange: (x: number, y: number) => void }) {
  const t = useTheme();
  const radius = size / 2;
  const thumb = size * 0.3;
  const maxOffset = radius - thumb / 2 - 8;
  const tx = useSharedValue(0);
  const ty = useSharedValue(0);
  const active = useSharedValue(0);
  const report = useCallback((x: number, y: number) => onChange(x, y), [onChange]);

  const pan = Gesture.Pan()
    .enabled(!disabled)
    .onBegin(() => {
      active.value = 1;
    })
    .onChange((e) => {
      let dx = tx.value + e.changeX;
      let dy = ty.value + e.changeY;
      const d = Math.hypot(dx, dy);
      if (d > maxOffset) {
        dx *= maxOffset / d;
        dy *= maxOffset / d;
      }
      tx.value = dx;
      ty.value = dy;
      runOnJS(report)(dx / maxOffset, -dy / maxOffset);
    })
    .onFinalize(() => {
      active.value = 0;
      tx.value = withSpring(0, t.motion.spring);
      ty.value = withSpring(0, t.motion.spring);
      runOnJS(report)(0, 0);
    });

  const thumbStyle = useAnimatedStyle(() => ({ transform: [{ translateX: tx.value }, { translateY: ty.value }, { scale: 1 + active.value * 0.06 }] }));
  const ringStyle = useAnimatedStyle(() => ({ opacity: 0.4 + active.value * 0.6 }));
  const ticks = Array.from({ length: 36 }, (_, i) => (i * 360) / 36);

  return (
    <View accessibilityLabel="Drive joystick" accessibilityRole="adjustable" style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center', opacity: disabled ? 0.4 : 1 }}>
      <Svg width={size} height={size} style={{ position: 'absolute' }}>
        <Circle cx={radius} cy={radius} r={radius - 1} fill={t.colors.surface} stroke={t.colors.border} strokeWidth={1} />
        {ticks.map((deg) => {
          const a = (deg * Math.PI) / 180;
          const major = deg % 90 === 0;
          const r0 = radius - (major ? 14 : 9);
          const r1 = radius - 5;
          return <Line key={deg} x1={radius + r0 * Math.cos(a)} y1={radius + r0 * Math.sin(a)} x2={radius + r1 * Math.cos(a)} y2={radius + r1 * Math.sin(a)} stroke={major ? t.colors.textFaint : t.colors.border} strokeWidth={major ? 1.5 : 1} />;
        })}
        <Circle cx={radius} cy={radius} r={maxOffset} fill="none" stroke={t.colors.border} strokeWidth={1} strokeDasharray="3 5" />
        <Line x1={radius} y1={radius - maxOffset} x2={radius} y2={radius + maxOffset} stroke={t.colors.border} strokeWidth={1} />
        <Line x1={radius - maxOffset} y1={radius} x2={radius + maxOffset} y2={radius} stroke={t.colors.border} strokeWidth={1} />
      </Svg>
      <Animated.View style={[{ position: 'absolute', width: maxOffset * 2 + thumb, height: maxOffset * 2 + thumb, borderRadius: radius, borderWidth: 1.5, borderColor: t.colors.accent }, ringStyle]} />
      <GestureDetector gesture={pan}>
        <Animated.View style={[{ width: thumb, height: thumb, borderRadius: thumb / 2, backgroundColor: t.colors.accent, borderWidth: 3, borderColor: t.colors.surface, alignItems: 'center', justifyContent: 'center' }, t.shadows.float, thumbStyle]}>
          <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: t.colors.surface, opacity: 0.9 }} />
        </Animated.View>
      </GestureDetector>
    </View>
  );
}
