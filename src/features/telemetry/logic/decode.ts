// Mirror of olivaw-proto's Telemetry v1 (19 bytes, little-endian). Keep in sync with
// olivaw-fw/olivaw-proto/src/telemetry.rs — its `layout_is_stable` test is the fixture below.

export type LinkState = 'off' | 'starting' | 'up' | 'fault';

export interface Telemetry {
  flags: number;
  batteryMv: number;
  batteryPct: number;
  left: number;
  right: number;
  uptimeS: number;
  rssiDbm: number;
  lidar: LinkState;
  wifi: LinkState;
  mqtt: LinkState;
  maxDutyPermille: number;
}

export const TELEMETRY_LEN = 19;
export const TELEMETRY_VERSION = 1;

export const FLAG = {
  E_STOP: 1 << 0,
  LOW_BATTERY: 1 << 1,
  CRITICAL_BATTERY: 1 << 2,
  BLE_CONNECTED: 1 << 3,
  WATCHDOG_STALE: 1 << 4,
  UART_OVERRUN: 1 << 5,
} as const;

export function hasFlag(flags: number, bit: number): boolean {
  return (flags & bit) === bit;
}

const LINKS: LinkState[] = ['off', 'starting', 'up', 'fault'];

export function decodeTelemetry(bytes: Uint8Array): Telemetry | null {
  if (bytes.length < TELEMETRY_LEN || bytes[0] !== TELEMETRY_VERSION) return null;
  const v = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const link = (i: number): LinkState => LINKS[Math.min(3, bytes[i] ?? 3)] ?? 'fault';
  return {
    flags: bytes[1] ?? 0,
    batteryMv: v.getUint16(2, true),
    batteryPct: bytes[4] ?? 0,
    left: v.getInt16(5, true),
    right: v.getInt16(7, true),
    uptimeS: v.getUint32(9, true),
    rssiDbm: v.getInt8(13),
    lidar: link(14),
    wifi: link(15),
    mqtt: link(16),
    maxDutyPermille: v.getUint16(17, true),
  };
}
