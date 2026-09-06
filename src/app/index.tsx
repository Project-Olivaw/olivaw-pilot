// Garage: find the car, connect, go drive.

import { router } from 'expo-router';
import { Bluetooth, GearSix, Scan } from 'phosphor-react-native';
import { useEffect } from 'react';
import { Pressable, View } from 'react-native';

import { useCar } from '@/features/ble/store';
import { CarHero } from '@/features/drive/components/CarHero';
import { useSettings } from '@/features/settings/store';
import { BatteryPill } from '@/features/telemetry/components/BatteryPill';
import { LinkPill } from '@/features/telemetry/components/LinkPill';
import { Button } from '@/ui/Button';
import { Card, Divider } from '@/ui/Card';
import { Chip } from '@/ui/Chip';
import { DotGrid } from '@/ui/DotGrid';
import { Screen } from '@/ui/Screen';
import { Label, Text } from '@/ui/Text';
import { useTheme } from '@/ui/ThemeProvider';

export default function Garage() {
  const t = useTheme();
  const link = useCar((s) => s.link);
  const telemetry = useCar((s) => s.telemetry);
  const connect = useCar((s) => s.connect);
  const deviceName = useSettings((s) => s.settings.deviceName);
  const busy = link.state === 'scanning' || link.state === 'connecting';

  useEffect(() => {
    if (link.state === 'connected') router.push('/drive');
  }, [link.state]);

  return (
    <Screen
      title="Pilot"
      subtitle="Project Olivaw"
      action={
        <Pressable onPress={() => router.push('/settings')} hitSlop={12} accessibilityLabel="Settings" style={{ width: t.sizes.tap, height: t.sizes.tap, alignItems: 'center', justifyContent: 'center', borderRadius: t.radii.control, backgroundColor: t.colors.surface, borderWidth: t.sizes.line, borderColor: t.colors.border }}>
          <GearSix size={t.sizes.iconLg} color={t.colors.textMuted} />
        </Pressable>
      }
    >
      {/* Vehicle card: floor grid, the car, and its state, like a fleet console's vehicle tile. */}
      <Card padded={false} style={{ overflow: 'hidden' }}>
        <View style={{ height: 260, alignItems: 'center', justifyContent: 'center' }}>
          <DotGrid height={260} />
          <View style={{ position: 'absolute', top: t.spacing.md, left: t.spacing.md, right: t.spacing.md, flexDirection: 'row', justifyContent: 'space-between' }}>
            <LinkPill state={link.state} rssi={link.rssi} />
            <BatteryPill pct={telemetry?.batteryPct ?? null} mv={telemetry?.batteryMv ?? null} />
          </View>
          <CarHero left={0} right={0} size={200} live={link.state === 'connected'} />
        </View>
        <View style={{ padding: t.spacing.lg }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <View>
              <Text variant="heading">{deviceName}</Text>
              <Text variant="bodySmall" color="textFaint" style={{ marginTop: 2 }}>
                {link.detail ?? (telemetry ? 'Last known state' : 'ESP32 differential drive')}
              </Text>
            </View>
            <Chip tone={telemetry?.lidar === 'up' ? 'accent' : 'neutral'} icon={<Scan size={12} color={telemetry?.lidar === 'up' ? t.colors.accentText : t.colors.textMuted} />}>
              {telemetry?.lidar === 'up' ? 'Lidar' : 'Lidar off'}
            </Chip>
          </View>
          {link.error && (
            <Text variant="bodySmall" color="bad" style={{ marginTop: t.spacing.sm }}>
              {link.error}
            </Text>
          )}
          <Divider />
          <View style={{ flexDirection: 'row', gap: t.spacing.lg }}>
            <Info label="Type" value="ESP32 car" />
            <Info label="Link" value="Bluetooth LE" />
            <Info label="Watchdog" value="500 ms" />
          </View>
        </View>
      </Card>

      <Card>
        <Text variant="bodyStrong">Before you drive</Text>
        <Text variant="bodySmall" color="textMuted" style={{ marginTop: t.spacing.xs }}>
          Power the car and wait for the slow blink. Keep the phone within a few metres. The car stops on its own half a second after it loses the link.
        </Text>
      </Card>

      <Button size="lg" icon={<Bluetooth size={18} color={t.colors.textInverse} weight="bold" />} label={busy ? (link.state === 'scanning' ? 'Scanning' : 'Connecting') : 'Connect and drive'} disabled={busy} onPress={() => void connect(deviceName)} />
    </Screen>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <View>
      <Label>{label}</Label>
      <Text variant="bodyStrong">{value}</Text>
    </View>
  );
}
