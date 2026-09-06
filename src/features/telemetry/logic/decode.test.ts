import { describe, expect, it } from 'vitest';
import { FLAG, decodeTelemetry, hasFlag } from './decode';

// From olivaw-proto/src/telemetry.rs `layout_is_stable`.
const FIXTURE = Uint8Array.from([
  1, 0b0000_1010, 0xa8, 0x2c, 63, 0x06, 0xff, 0xe8, 0x03, 0x40, 0xe2, 0x01, 0x00, 0xbd, 2, 1, 0, 0x26, 0x02,
]);

describe('decodeTelemetry', () => {
  it('decodes the shared fixture', () => {
    const t = decodeTelemetry(FIXTURE);
    expect(t).toEqual({
      flags: 0b1010,
      batteryMv: 11432,
      batteryPct: 63,
      left: -250,
      right: 1000,
      uptimeS: 123456,
      rssiDbm: -67,
      lidar: 'up',
      wifi: 'starting',
      mqtt: 'off',
      maxDutyPermille: 550,
    });
    expect(hasFlag(t?.flags ?? 0, FLAG.BLE_CONNECTED)).toBe(true);
    expect(hasFlag(t?.flags ?? 0, FLAG.E_STOP)).toBe(false);
  });
  it('rejects short frames and other versions', () => {
    expect(decodeTelemetry(FIXTURE.slice(0, 10))).toBeNull();
    const bad = Uint8Array.from(FIXTURE);
    bad[0] = 2;
    expect(decodeTelemetry(bad)).toBeNull();
  });
});
