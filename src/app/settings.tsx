import { router } from 'expo-router';
import { Pressable, Switch, TextInput, View } from 'react-native';

import { DEFAULT_SETTINGS, useSettings } from '@/features/settings/store';
import { Button } from '@/ui/Button';
import { Card } from '@/ui/Card';
import { Screen } from '@/ui/Screen';
import { Label, Text } from '@/ui/Text';
import { THEME_MODES, useTheme } from '@/ui/ThemeProvider';

function Row({ label, children, last }: { label: string; children: React.ReactNode; last?: boolean }) {
  const t = useTheme();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: t.sizes.tap, borderBottomWidth: last ? 0 : t.sizes.line, borderColor: t.colors.border }}>
      <Text variant="body">{label}</Text>
      {children}
    </View>
  );
}

function Choice<T extends string>({ value, options, labels, onChange }: { value: T; options: readonly T[]; labels?: Record<T, string>; onChange: (v: T) => void }) {
  const t = useTheme();
  return (
    <View style={{ flexDirection: 'row', backgroundColor: t.colors.surfaceAlt, borderRadius: t.radii.control, padding: 2, borderWidth: t.sizes.line, borderColor: t.colors.border }}>
      {options.map((o) => {
        const on = o === value;
        return (
          <Pressable key={o} onPress={() => onChange(o)} style={{ paddingHorizontal: t.spacing.md, height: 30, justifyContent: 'center', borderRadius: t.radii.control - 3, backgroundColor: on ? t.colors.surface : 'transparent' }}>
            <Text variant="label" style={{ color: on ? t.colors.text : t.colors.textFaint }}>
              {labels?.[o] ?? o}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export default function Settings() {
  const t = useTheme();
  const s = useSettings((x) => x.settings);
  const update = useSettings((x) => x.update);
  const track = { true: t.colors.accent, false: t.colors.borderStrong };
  return (
    <Screen
      title="Settings"
      action={
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <Text variant="bodyStrong" color="accent">
            Done
          </Text>
        </Pressable>
      }
    >
      <Card title="Car">
        <Label>Bluetooth name</Label>
        <TextInput value={s.deviceName} onChangeText={(deviceName) => update({ deviceName })} autoCapitalize="characters" autoCorrect={false} style={{ ...t.typography.mono, fontSize: 15, color: t.colors.text, paddingVertical: t.spacing.sm, paddingHorizontal: t.spacing.md, marginTop: t.spacing.xs, borderWidth: t.sizes.line, borderColor: t.colors.border, borderRadius: t.radii.control, backgroundColor: t.colors.surfaceAlt }} />
      </Card>
      <Card title="Controls">
        <Row label="Control">
          <Choice value={s.controlMode} options={['joystick', 'dpad'] as const} labels={{ joystick: 'Joystick', dpad: 'D-pad' }} onChange={(controlMode) => update({ controlMode })} />
        </Row>
        <Row label="Send rate">
          <Choice value={String(s.sendHz) as '10' | '20' | '30'} options={['10', '20', '30'] as const} labels={{ '10': '10 Hz', '20': '20 Hz', '30': '30 Hz' }} onChange={(v) => update({ sendHz: Number(v) })} />
        </Row>
        <Row label="Deadzone">
          <Choice value={String(s.deadzone) as '0.05' | '0.08' | '0.15'} options={['0.05', '0.08', '0.15'] as const} labels={{ '0.05': 'Tight', '0.08': 'Normal', '0.15': 'Wide' }} onChange={(v) => update({ deadzone: Number(v) })} />
        </Row>
        <Row label="Stick curve">
          <Choice value={String(s.expo) as '1' | '1.6' | '2.2'} options={['1', '1.6', '2.2'] as const} labels={{ '1': 'Linear', '1.6': 'Soft', '2.2': 'Softer' }} onChange={(v) => update({ expo: Number(v) })} />
        </Row>
        <Row label="Invert forward and back" last>
          <Switch value={s.invertY} onValueChange={(invertY) => update({ invertY })} trackColor={track} />
        </Row>
      </Card>
      <Card title="Phone">
        <Row label="Keep screen awake">
          <Switch value={s.keepAwake} onValueChange={(keepAwake) => update({ keepAwake })} trackColor={track} />
        </Row>
        <Row label="Haptics">
          <Switch value={s.haptics} onValueChange={(haptics) => update({ haptics })} trackColor={track} />
        </Row>
        <Row label="Theme" last>
          <Choice value={s.themeMode} options={THEME_MODES} labels={{ system: 'Auto', light: 'Light', dark: 'Dark' }} onChange={(themeMode) => update({ themeMode })} />
        </Row>
      </Card>
      <Button tone="quiet" label="Reset to defaults" onPress={() => update(DEFAULT_SETTINGS)} />
      <Text variant="bodySmall" color="textFaint" align="center">
        The car keeps its own watchdog and duty cap. The phone can only ask for less.
      </Text>
    </Screen>
  );
}
