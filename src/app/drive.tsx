// Drive: the cockpit. Streams drive frames at `sendHz` while connected and foregrounded.

import { router } from 'expo-router';
import { useKeepAwake } from 'expo-keep-awake';
import { CaretLeft, GameController, Scan, SquaresFour } from 'phosphor-react-native';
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
import { Chip } from '@/ui/Chip';
import { DotGrid } from '@/ui/DotGrid';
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

  // Fixed-rate send loop while connected + foregrounded; silence lets the watchdog stop the car.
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

  const joystick = settings.controlMode === 'joystick';

  return (
    <Screen scroll={false}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Pressable onPress={() => void disconnect()} hitSlop={12} accessibilityLabel="Back to garage" style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
          <CaretLeft size={18} color={t.colors.textMuted} weight="bold" />
          <Text variant="bodyStrong" color="textMuted">
            Garage
          </Text>
        </Pressable>
        <View style={{ flexDirection: 'row', gap: t.spacing.sm }}>
          <BatteryPill pct={telemetry?.batteryPct ?? null} mv={telemetry?.batteryMv ?? null} />
          <LinkPill state={link.state} rssi={link.rssi} />
        </View>
      </View>

      <View style={{ height: 150, alignItems: 'center', justifyContent: 'center', borderRadius: t.radii.panel, overflow: 'hidden', borderWidth: t.sizes.line, borderColor: t.colors.border, backgroundColor: t.colors.surface }}>
        <DotGrid height={150} />
        <CarHero left={shown.left} right={shown.right} size={130} live={connected} />
        <View style={{ position: 'absolute', right: t.spacing.md, top: t.spacing.md, gap: 6, alignItems: 'flex-end' }}>
          <Chip tone={telemetry?.lidar === 'up' ? 'accent' : 'neutral'}>{`Lidar ${telemetry?.lidar ?? 'n/a'}`}</Chip>
          <Chip tone={telemetry?.wifi === 'up' ? 'good' : 'neutral'}>{`Wi-Fi ${telemetry?.wifi ?? 'n/a'}`}</Chip>
          <Chip tone={telemetry?.mqtt === 'up' ? 'good' : 'neutral'}>{`MQTT ${telemetry?.mqtt ?? 'n/a'}`}</Chip>
        </View>
      </View>

      <TelemetryStrip t={telemetry} />

      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        {joystick ? <Joystick size={t.sizes.joystick} disabled={!connected || latched} onChange={onStick} /> : <DPad size={t.sizes.dpad} disabled={!connected || latched} onChange={onDpad} />}
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: t.spacing.lg }}>
        <View style={{ flex: 1 }}>
          <SpeedLimiter value={settings.speedLimit} onChange={(v) => update({ speedLimit: v })} />
        </View>
        <EStopButton latched={latched} onPress={latched ? clear : estop} />
      </View>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Pressable onPress={() => update({ controlMode: joystick ? 'dpad' : 'joystick' })} style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }} accessibilityLabel="Switch control mode">
          {joystick ? <SquaresFour size={16} color={t.colors.textMuted} /> : <GameController size={16} color={t.colors.textMuted} />}
          <Text variant="bodySmall" color="textMuted">
            {joystick ? 'Use D-pad' : 'Use joystick'}
          </Text>
        </Pressable>
        <Pressable onPress={() => lidar(!lidarOn)} style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }} accessibilityLabel="Toggle lidar">
          <Scan size={16} color={t.colors.accent} />
          <Text variant="bodySmall" color="accent">
            {lidarOn ? 'Stop lidar' : 'Start lidar'}
          </Text>
        </Pressable>
      </View>
    </Screen>
  );
}
