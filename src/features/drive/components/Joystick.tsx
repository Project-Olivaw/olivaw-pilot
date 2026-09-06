// 2-axis joystick: reports (x, y) in [-1, 1], springs back to centre on release.

import { useCallback } from 'react';
import { View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { runOnJS, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

import { useTheme } from '@/ui/ThemeProvider';

export function Joystick({ size, disabled, onChange }: { size: number; disabled?: boolean; onChange: (x: number, y: number) => void }) {
  const t = useTheme();
  const radius = size / 2;
  const thumb = size / 3;
  const maxOffset = radius - thumb / 2 - 6;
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

  const thumbStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: tx.value }, { translateY: ty.value }, { scale: 1 + active.value * 0.08 }],
  }));
  const ringStyle = useAnimatedStyle(() => ({ opacity: 0.35 + active.value * 0.45 }));

  return (
    <View
      accessibilityLabel="Drive joystick"
      accessibilityRole="adjustable"
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        backgroundColor: t.colors.surfaceAlt,
        alignItems: 'center',
        justifyContent: 'center',
        opacity: disabled ? 0.4 : 1,
        borderWidth: t.sizes.line,
        borderColor: t.colors.hairline,
      }}
    >
      <Animated.View
        style={[
          { position: 'absolute', width: size - 24, height: size - 24, borderRadius: radius, borderWidth: t.sizes.lineStrong, borderColor: t.colors.accent },
          ringStyle,
        ]}
      />
      <View style={{ position: 'absolute', width: '70%', height: 1, backgroundColor: t.colors.hairline }} />
      <View style={{ position: 'absolute', height: '70%', width: 1, backgroundColor: t.colors.hairline }} />
      <GestureDetector gesture={pan}>
        <Animated.View
          style={[
            { width: thumb, height: thumb, borderRadius: thumb / 2, backgroundColor: t.colors.accent, borderWidth: 3, borderColor: t.colors.surface },
            t.shadows.glowAccent,
            thumbStyle,
          ]}
        />
      </GestureDetector>
    </View>
  );
}
