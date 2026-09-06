// Joystick (x, y in -1..1) → per-side per-mille. Pure.

export interface DriveCommand {
  left: number;
  right: number;
}

export const SPEED_MAX = 1000;

export interface MixOptions {
  /** Radius below which the stick reads as centred. */
  deadzone: number;
  /** 1 = linear, 2 = squared (finer control near centre). */
  expo: number;
  /** Flip forward/back. */
  invertY: boolean;
  /** Fraction of full scale the app allows (0..1); the car applies its own cap too. */
  limit: number;
}

export const DEFAULT_MIX: MixOptions = { deadzone: 0.08, expo: 1.6, invertY: false, limit: 1 };

function clamp(v: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, v));
}

function shape(v: number, expo: number): number {
  return Math.sign(v) * Math.abs(v) ** expo;
}

/** Ratio-preserving arcade mix: a hard turn at full throttle still turns. */
export function mixJoystick(x: number, y: number, o: MixOptions = DEFAULT_MIX): DriveCommand {
  let cx = clamp(x, -1, 1);
  let cy = clamp(y, -1, 1);
  if (o.invertY) cy = -cy;
  const r = Math.hypot(cx, cy);
  if (r < o.deadzone) return { left: 0, right: 0 };
  const scale = (r - o.deadzone) / (1 - o.deadzone) / r;
  cx *= scale;
  cy *= scale;
  const throttle = shape(cy, o.expo);
  const steer = shape(cx, o.expo) * 0.85;
  let left = throttle + steer;
  let right = throttle - steer;
  const peak = Math.max(Math.abs(left), Math.abs(right));
  if (peak > 1) {
    left /= peak;
    right /= peak;
  }
  const lim = clamp(o.limit, 0, 1) * SPEED_MAX;
  return { left: Math.round(left * lim), right: Math.round(right * lim) };
}

/** D-pad: eight directions at full scale, spin in place on pure left/right. */
export function mixDpad(dir: 'up' | 'down' | 'left' | 'right' | null, limit = 1): DriveCommand {
  const s = Math.round(clamp(limit, 0, 1) * SPEED_MAX);
  switch (dir) {
    case 'up':
      return { left: s, right: s };
    case 'down':
      return { left: -s, right: -s };
    case 'left':
      return { left: -s, right: s };
    case 'right':
      return { left: s, right: -s };
    default:
      return { left: 0, right: 0 };
  }
}
