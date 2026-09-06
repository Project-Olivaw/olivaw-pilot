import { CaretDown, CaretLeft, CaretRight, CaretUp } from 'phosphor-react-native';
import { Pressable, View } from 'react-native';

import { tapFeedback } from '@/lib/haptics';
import { useTheme } from '@/ui/ThemeProvider';

export type Dir = 'up' | 'down' | 'left' | 'right';

const KEYS: { dir: Dir; Icon: typeof CaretUp; x: number; y: number }[] = [
  { dir: 'up', Icon: CaretUp, x: 1, y: 0 },
  { dir: 'left', Icon: CaretLeft, x: 0, y: 1 },
  { dir: 'right', Icon: CaretRight, x: 2, y: 1 },
  { dir: 'down', Icon: CaretDown, x: 1, y: 2 },
];

function Key({ dir, Icon, x, y, cell, disabled, onChange }: { dir: Dir; Icon: typeof CaretUp; x: number; y: number; cell: number; disabled?: boolean | undefined; onChange: (dir: Dir | null) => void }) {
  const t = useTheme();
  return (
    <Pressable
      disabled={disabled}
      onPressIn={() => {
        tapFeedback();
        onChange(dir);
      }}
      onPressOut={() => onChange(null)}
      style={({ pressed }) => ({ position: 'absolute', left: x * cell + 3, top: y * cell + 3, width: cell - 6, height: cell - 6, borderRadius: t.radii.control, backgroundColor: pressed ? t.colors.accent : t.colors.surface, borderWidth: t.sizes.line, borderColor: pressed ? t.colors.accent : t.colors.border, alignItems: 'center', justifyContent: 'center' })}
    >
      {({ pressed }) => <Icon size={26} weight="bold" color={pressed ? t.colors.accentInk : t.colors.text} />}
    </Pressable>
  );
}

export function DPad({ size, disabled, onChange }: { size: number; disabled?: boolean; onChange: (dir: Dir | null) => void }) {
  const t = useTheme();
  const cell = size / 3;
  return (
    <View style={{ width: size, height: size, opacity: disabled ? 0.4 : 1 }}>
      {KEYS.map((k) => (
        <Key key={k.dir} {...k} cell={cell} disabled={disabled} onChange={onChange} />
      ))}
      <View style={{ position: 'absolute', left: cell + 3, top: cell + 3, width: cell - 6, height: cell - 6, borderRadius: (cell - 6) / 2, borderWidth: t.sizes.line, borderColor: t.colors.border, borderStyle: 'dashed' }} />
    </View>
  );
}
