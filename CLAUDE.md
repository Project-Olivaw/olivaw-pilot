# CLAUDE.md — olivaw-pilot

> Expo controller app for the Olivaw car. Follows the Grisú Expo golden path (pnpm, SDK 57, expo-router,
> Zustand, strict TS, one `theme.ts`, pure logic under `logic/`, `pnpm verify`) **without** the store layers —
> no ads, IAP, SQLite or i18n: this is a tool for our own hardware, not a store product.
> Vault: `../P-Olivaw-Second-Brain/P-Olivaw-Second-Brain/Home.md`.

- `src/ui/theme.ts` is the only file allowed to contain a hex, spacing, radius or font size. `theme.test.ts`
  asserts WCAG contrast for both schemes — if it fails, change the token, not the test.
- `src/**/logic/*.ts` imports nothing from React/Expo/react-native (ESLint enforces); tests live there.
- Wire formats mirror `olivaw-fw/olivaw-proto` (telemetry fixture, control opcodes) and `olivaw-drive`
  (drive frame). Change them together.
- The car's safety (watchdog, duty cap, E-stop latch) lives in the firmware; the phone only asks for less.
- Never edit `ios/` or `android/`; every native setting comes from `app.json`.
- BLE needs a dev build on a physical device. `pnpm verify` must be green before anything is called done.
