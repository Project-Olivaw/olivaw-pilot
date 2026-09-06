import { Pressable, View } from 'react-native';

import { tapFeedback } from '@/lib/haptics';
import { useTheme } from '@/ui/ThemeProvider';
import { Text } from '@/ui/Text';

export type Dir = 'up' | 'down' | 'left' | 'right';

const KEYS: { dir: Dir; glyph: string; x: number; y: number }[] = [
  { dir: 'up', glyph: '▲', x: 1, y: 0 },
  { dir: 'left', glyph: '◀', x: 0, y: 1 },
  { dir: 'right', glyph: '▶', x: 2, y: 1 },
  { dir: 'down', glyph: '▼', x: 1, y: 2 },
];

function Key({ dir, glyph, x, y, cell, disabled, onChange }: { dir: Dir; glyph: string; x: number; y: number; cell: number; disabled?: boolean | undefined; onChange: (dir: Dir | null) => void }) {
  const t = useTheme();
  return (
    <Pressable
      disabled={disabled}
      onPressIn={() => {
        tapFeedback();
        onChange(dir);
      }}
      onPressOut={() => onChange(null)}
      style={({ pressed }) => ({
        position: 'absolute',
        left: x * cell + 3,
        top: y * cell + 3,
        width: cell - 6,
        height: cell - 6,
        borderRadius: t.radii.md,
        backgroundColor: pressed ? t.colors.accent : t.colors.surfaceAlt,
        alignItems: 'center',
        justifyContent: 'center',
      })}
    >
      {({ pressed }) => (
        <Text variant="title" style={{ color: pressed ? t.colors.accentInk : t.colors.text }}>
          {glyph}
        </Text>
      )}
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
      <View
        style={{
          position: 'absolute',
          left: cell + 3,
          top: cell + 3,
          width: cell - 6,
          height: cell - 6,
          borderRadius: (cell - 6) / 2,
          borderWidth: t.sizes.lineStrong,
          borderColor: t.colors.border,
        }}
      />
    </View>
  );
}
