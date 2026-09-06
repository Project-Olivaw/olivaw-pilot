import { Pressable, View } from 'react-native';

import { impactHeavy } from '@/lib/haptics';
import { useTheme } from '@/ui/ThemeProvider';
import { Text } from '@/ui/Text';

export function EStopButton({ latched, onPress }: { latched: boolean; onPress: () => void }) {
  const t = useTheme();
  const bg = latched ? t.colors.good : t.colors.bad;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={latched ? 'Clear emergency stop' : 'Emergency stop'}
      onPress={() => {
        impactHeavy();
        onPress();
      }}
      style={({ pressed }) => ({ transform: [{ scale: pressed ? 0.94 : 1 }] })}
    >
      <View
        style={{
          width: t.sizes.estop,
          height: t.sizes.estop,
          borderRadius: t.sizes.estop / 2,
          backgroundColor: bg,
          alignItems: 'center',
          justifyContent: 'center',
          borderWidth: 4,
          borderColor: t.colors.surface,
          shadowColor: bg,
          shadowOpacity: 0.6,
          shadowRadius: 18,
          shadowOffset: { width: 0, height: 0 },
          elevation: 8,
        }}
      >
        <Text variant="label" style={{ color: t.colors.textInverse, fontFamily: t.fonts.display, fontSize: 12 }}>
          {latched ? 'CLEAR' : 'STOP'}
        </Text>
      </View>
    </Pressable>
  );
}
