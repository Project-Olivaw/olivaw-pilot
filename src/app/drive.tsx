// Drive: the cockpit. Streams drive frames at `sendHz` while connected and foregrounded.

import { router } from 'expo-router';
import { useKeepAwake } from 'expo-keep-awake';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState, Pressable, View } from 'react-native';

import { useCar } from '@/features/ble/store';
import { CarHero } from '@/features/drive/components/CarHero';
import { DPad, type Dir } from '@/features/drive/components/DPad';
import { EStopButton } from '@/features/drive/components/EStopButton';
import { Joystick } from '@/features/drive/components/Joystick';
import { SpeedLimiter } from '@/features/drive/components/SpeedLimiter';
import { mixDpad, mixJoystick, type DriveCommand } from '@/features/drive/logic/mix';
import { initialSendState, shouldSend, type SendState } from '@/features/drive/logic/sendPolicy';
import { useSettings } from '@/features/settings/store';
import { BatteryPill } from '@/features/telemetry/components/BatteryPill';
import { LinkPill } from '@/features/telemetry/components/LinkPill';
import { TelemetryStrip } from '@/features/telemetry/components/TelemetryStrip';
import { FLAG, hasFlag } from '@/features/telemetry/logic/decode';
import { Pill } from '@/ui/Pill';
import { Screen } from '@/ui/Screen';
import { Text } from '@/ui/Text';
import { useTheme } from '@/ui/ThemeProvider';

export default function Drive() {
  const t = useTheme();
  const settings = useSettings((s) => s.settings);
  const update = useSettings((s) => s.update);
  const link = useCar((s) => s.link);
  const telemetry = useCar((s) => s.telemetry);
  const drive = useCar((s) => s.drive);
  const estop = useCar((s) => s.estop);
  const clear = useCar((s) => s.clear);
  const lidar = useCar((s) => s.lidar);
  const disconnect = useCar((s) => s.disconnect);
  const connected = link.state === 'connected';
  const latched = telemetry ? hasFlag(telemetry.flags, FLAG.E_STOP) : false;
  const lidarOn = telemetry?.lidar === 'up' || telemetry?.lidar === 'starting';

  useKeepAwake();

  // Latest intent from the control, read by the send loop.
  const wanted = useRef<DriveCommand>({ left: 0, right: 0 });
  const [shown, setShown] = useState<DriveCommand>({ left: 0, right: 0 });
  const onStick = useCallback(
    (x: number, y: number) => {
      wanted.current = mixJoystick(x, y, { deadzone: settings.deadzone, expo: settings.expo, invertY: settings.invertY, limit: settings.speedLimit });
      setShown(wanted.current);
    },
    [settings.deadzone, settings.expo, settings.invertY, settings.speedLimit],
  );
  const onDpad = useCallback(
    (dir: Dir | null) => {
      wanted.current = mixDpad(dir, settings.speedLimit);
      setShown(wanted.current);
    },
    [settings.speedLimit],
  );

  // The send loop: fixed rate while connected + foregrounded; silence lets the watchdog stop the car.
  useEffect(() => {
    if (!connected) return;
    let state: SendState = initialSendState;
    let foreground = AppState.currentState === 'active';
    const sub = AppState.addEventListener('change', (s) => {
      foreground = s === 'active';
      if (!foreground) drive({ left: 0, right: 0 });
    });
    const id = setInterval(() => {
      if (!foreground) return;
      const now = Date.now();
      const { left, right } = wanted.current;
      if (shouldSend(state, now, left, right, settings.sendHz)) {
        drive({ left, right });
        state = { lastSentMs: now, lastLeft: left, lastRight: right };
      }
    }, 10);
    return () => {
      clearInterval(id);
      sub.remove();
      drive({ left: 0, right: 0 });
    };
  }, [connected, drive, settings.sendHz]);

  useEffect(() => {
    if (link.state === 'disconnected' || link.state === 'error') router.back();
  }, [link.state]);

  const controlSize = settings.controlMode === 'joystick' ? t.sizes.joystick : t.sizes.dpad;

  return (
    <Screen scroll={false}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Pressable onPress={() => void disconnect()} hitSlop={12}>
          <Text variant="body" color="textMuted">
            ‹ Garage
          </Text>
        </Pressable>
        <View style={{ flexDirection: 'row', gap: t.spacing.sm }}>
          <BatteryPill pct={telemetry?.batteryPct ?? null} mv={telemetry?.batteryMv ?? null} />
          <LinkPill state={link.state} rssi={link.rssi} />
        </View>
      </View>

      <View style={{ alignItems: 'center', marginTop: -t.spacing.sm }}>
        <CarHero left={shown.left} right={shown.right} size={150} />
        <View style={{ flexDirection: 'row', gap: t.spacing.sm }}>
          <Pill tone={telemetry?.lidar === 'up' ? 'good' : 'neutral'}>lidar {telemetry?.lidar ?? '—'}</Pill>
          <Pill tone={telemetry?.wifi === 'up' ? 'good' : 'neutral'}>wifi {telemetry?.wifi ?? '—'}</Pill>
          <Pill tone={telemetry?.mqtt === 'up' ? 'good' : 'neutral'}>mqtt {telemetry?.mqtt ?? '—'}</Pill>
        </View>
      </View>

      <TelemetryStrip t={telemetry} />

      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        {settings.controlMode === 'joystick' ? (
          <Joystick size={controlSize} disabled={!connected || latched} onChange={onStick} />
        ) : (
          <DPad size={controlSize} disabled={!connected || latched} onChange={onDpad} />
        )}
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: t.spacing.lg }}>
        <View style={{ flex: 1 }}>
          <SpeedLimiter value={settings.speedLimit} onChange={(v) => update({ speedLimit: v })} />
        </View>
        <EStopButton latched={latched} onPress={latched ? clear : estop} />
      </View>

      <View style={{ flexDirection: 'row', gap: t.spacing.sm, justifyContent: 'space-between' }}>
        <Pressable onPress={() => update({ controlMode: settings.controlMode === 'joystick' ? 'dpad' : 'joystick' })}>
          <Text variant="bodySmall" color="textMuted">
            {settings.controlMode === 'joystick' ? 'Switch to D-pad' : 'Switch to joystick'}
          </Text>
        </Pressable>
        <Pressable onPress={() => lidar(!lidarOn)}>
          <Text variant="bodySmall" color="accent">
            {lidarOn ? 'Stop lidar' : 'Start lidar'}
          </Text>
        </Pressable>
      </View>
    </Screen>
  );
}
