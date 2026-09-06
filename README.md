# olivaw-pilot

The phone controller for the Olivaw car. Connects over Bluetooth LE to the
[olivaw-fw](https://github.com/Project-Olivaw/olivaw-fw) firmware, streams drive frames at 20 Hz
from a joystick or d-pad, shows battery, link quality and the car's flags, and carries the E-stop,
lidar and speed-limit controls.

Expo SDK 57 · expo-router · TypeScript strict · Zustand · Reanimated 4 · react-native-ble-plx · Vitest. pnpm only.

## Run

BLE is a native module, so this is a **dev build**, never Expo Go:

```sh
pnpm install
pnpm ios          # expo run:ios --device   (a real iPhone; the simulator has no Bluetooth)
pnpm android      # expo run:android
pnpm start        # Metro for an installed dev build
pnpm verify       # typecheck + lint + test
```

Never edit `ios/` or `android/` — they are build output (`pnpm prebuild` regenerates them).

## How it drives

1. **Garage** scans for the service UUID, filters by name (`OLIVAW-CAR`, editable in Settings), connects with MTU 185 and subscribes to telemetry.
2. **Drive** mixes the stick (`features/drive/logic/mix.ts`: deadzone, expo curve, ratio-preserving saturation, phone-side limit) and sends `"<left>,<right>\n"` per-mille frames on a fixed schedule (`sendPolicy.ts`). Zeros keep flowing while the stick is centred so the car's 500 ms watchdog knows the link is alive; backgrounding the app stops the stream and the watchdog stops the car.
3. Telemetry notifications (19-byte frame, `features/telemetry/logic/decode.ts`) drive the battery pill, the motor bars, the flags and the E-stop button state.

## Layout

```
src/
  app/            _layout · index (Garage) · drive · settings — thin routes
  features/ble/   transport.ts (CarLink) · store.ts · manager.ts · logic/uuids.ts
  features/drive/ logic/{mix,frame,sendPolicy}.ts (tested) · components/{Joystick,DPad,EStopButton,SpeedLimiter,CarHero}
  features/telemetry/ logic/{decode,base64}.ts (tested) · components/{BatteryPill,LinkPill,TelemetryStrip}
  features/settings/  store.ts (AsyncStorage-backed)
  ui/             theme.ts (the only file with colours) · theme.test.ts (WCAG contrast) · Screen Card Button Pill Text StatTile
  lib/            haptics.ts
```
