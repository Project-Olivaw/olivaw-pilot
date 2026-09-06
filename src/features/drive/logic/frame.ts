// The drive wire frame: ASCII "<left>,<right>\n", per-mille. Matches olivaw-drive's cmdvel.

import type { DriveCommand } from './mix';

const clampInt = (v: number) => Math.round(Math.min(1000, Math.max(-1000, v)));

export function formatDriveFrame(cmd: DriveCommand): string {
  return `${clampInt(cmd.left)},${clampInt(cmd.right)}\n`;
}

/** Control opcodes (olivaw-proto/src/control.rs). */
export const CONTROL = {
  E_STOP: 0x01,
  CLEAR: 0x02,
  LIDAR_ON: 0x10,
  LIDAR_OFF: 0x11,
  UPLINK_ON: 0x20,
  UPLINK_OFF: 0x21,
  SET_MAX_DUTY: 0x30,
} as const;

export function controlBytes(op: number, permille?: number): number[] {
  if (op === CONTROL.SET_MAX_DUTY) {
    const p = Math.round(Math.min(1000, Math.max(0, permille ?? 0)));
    return [op, p & 0xff, (p >> 8) & 0xff];
  }
  return [op];
}
