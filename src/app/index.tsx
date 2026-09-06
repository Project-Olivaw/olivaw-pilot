// Garage: find the car, connect, go drive.

import { router } from 'expo-router';
import { useEffect } from 'react';
import { Pressable, View } from 'react-native';

import { useCar } from '@/features/ble/store';
import { CarHero } from '@/features/drive/components/CarHero';
import { useSettings } from '@/features/settings/store';
import { BatteryPill } from '@/features/telemetry/components/BatteryPill';
import { LinkPill } from '@/features/telemetry/components/LinkPill';
import { Button } from '@/ui/Button';
import { Card } from '@/ui/Card';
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
      glow
      eyebrow="Project Olivaw"
      title="Pilot"
      action={
        <Pressable onPress={() => router.push('/settings')} hitSlop={12}>
          <Text variant="body" color="textMuted">
            Settings
          </Text>
        </Pressable>
      }
    >
      <View style={{ alignItems: 'center', paddingVertical: t.spacing.xl }}>
        <CarHero left={0} right={0} size={220} />
      </View>

      <Card>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <View>
            <Label>Vehicle</Label>
            <Text variant="heading">{deviceName}</Text>
          </View>
          <LinkPill state={link.state} rssi={link.rssi} />
        </View>
        <View style={{ flexDirection: 'row', gap: t.spacing.sm, marginTop: t.spacing.md, alignItems: 'center' }}>
          <BatteryPill pct={telemetry?.batteryPct ?? null} mv={telemetry?.batteryMv ?? null} />
          <Text variant="bodySmall" color="textFaint">
            {link.detail ?? (telemetry ? 'last known' : 'not linked yet')}
          </Text>
        </View>
        {link.error && (
          <Text variant="bodySmall" color="bad" style={{ marginTop: t.spacing.sm }}>
            {link.error}
          </Text>
        )}
      </Card>

      <Card tone="surfaceAlt">
        <Label>Before you drive</Label>
        <Text variant="bodySmall" color="textMuted" style={{ marginTop: t.spacing.xs }}>
          Power the car, wait for the slow blink (advertising), keep the phone within a few metres. The car stops
          by itself half a second after it loses the link.
        </Text>
      </Card>

      <Button
        size="lg"
        label={busy ? (link.state === 'scanning' ? 'Scanning…' : 'Connecting…') : 'Connect and drive'}
        disabled={busy}
        onPress={() => void connect(deviceName)}
      />
    </Screen>
  );
}
