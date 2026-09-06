import { router } from 'expo-router';
import { Pressable, Switch, TextInput, View } from 'react-native';

import { DEFAULT_SETTINGS, useSettings } from '@/features/settings/store';
import { Button } from '@/ui/Button';
import { Card } from '@/ui/Card';
import { Screen } from '@/ui/Screen';
import { Label, Text } from '@/ui/Text';
import { THEME_MODES, useTheme } from '@/ui/ThemeProvider';

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  const t = useTheme();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: t.sizes.tap }}>
      <Text variant="body">{label}</Text>
      {children}
    </View>
  );
}

function Choice<T extends string>({ value, options, onChange }: { value: T; options: readonly T[]; onChange: (v: T) => void }) {
  const t = useTheme();
  return (
    <View style={{ flexDirection: 'row', gap: t.spacing.xs }}>
      {options.map((o) => (
        <Pressable
          key={o}
          onPress={() => onChange(o)}
          style={{
            paddingHorizontal: t.spacing.md,
            paddingVertical: t.spacing.xs + 2,
            borderRadius: t.radii.pill,
            backgroundColor: o === value ? t.colors.accent : t.colors.surfaceAlt,
          }}
        >
          <Text variant="bodySmall" style={{ color: o === value ? t.colors.accentInk : t.colors.textMuted }}>
            {o}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

export default function Settings() {
  const t = useTheme();
  const s = useSettings((x) => x.settings);
  const update = useSettings((x) => x.update);
  return (
    <Screen
      eyebrow="Olivaw Pilot"
      title="Settings"
      action={
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <Text variant="body" color="accent">
            Done
          </Text>
        </Pressable>
      }
    >
      <Card title="Car">
        <Label>Bluetooth name</Label>
        <TextInput
          value={s.deviceName}
          onChangeText={(deviceName) => update({ deviceName })}
          autoCapitalize="characters"
          autoCorrect={false}
          style={{ ...t.typography.mono, color: t.colors.text, paddingVertical: t.spacing.sm, borderBottomWidth: 1, borderColor: t.colors.border }}
        />
      </Card>
      <Card title="Controls">
        <Row label="Control">
          <Choice value={s.controlMode} options={['joystick', 'dpad'] as const} onChange={(controlMode) => update({ controlMode })} />
        </Row>
        <Row label="Send rate">
          <Choice value={String(s.sendHz) as '10' | '20' | '30'} options={['10', '20', '30'] as const} onChange={(v) => update({ sendHz: Number(v) })} />
        </Row>
        <Row label="Deadzone">
          <Choice value={String(s.deadzone) as '0.05' | '0.08' | '0.15'} options={['0.05', '0.08', '0.15'] as const} onChange={(v) => update({ deadzone: Number(v) })} />
        </Row>
        <Row label="Stick curve">
          <Choice value={String(s.expo) as '1' | '1.6' | '2.2'} options={['1', '1.6', '2.2'] as const} onChange={(v) => update({ expo: Number(v) })} />
        </Row>
        <Row label="Invert forward/back">
          <Switch value={s.invertY} onValueChange={(invertY) => update({ invertY })} trackColor={{ true: t.colors.accent }} />
        </Row>
      </Card>
      <Card title="Phone">
        <Row label="Keep screen awake while driving">
          <Switch value={s.keepAwake} onValueChange={(keepAwake) => update({ keepAwake })} trackColor={{ true: t.colors.accent }} />
        </Row>
        <Row label="Haptics">
          <Switch value={s.haptics} onValueChange={(haptics) => update({ haptics })} trackColor={{ true: t.colors.accent }} />
        </Row>
        <Row label="Theme">
          <Choice value={s.themeMode} options={THEME_MODES} onChange={(themeMode) => update({ themeMode })} />
        </Row>
      </Card>
      <Button tone="ghost" label="Reset to defaults" onPress={() => update(DEFAULT_SETTINGS)} />
      <Text variant="bodySmall" color="textFaint" align="center">
        The car keeps its own 500 ms watchdog and duty cap — the phone can only ever ask for less.
      </Text>
    </Screen>
  );
}
