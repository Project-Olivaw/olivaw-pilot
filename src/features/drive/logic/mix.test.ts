import { describe, expect, it } from 'vitest';
import { DEFAULT_MIX, mixDpad, mixJoystick } from './mix';

const linear = { ...DEFAULT_MIX, expo: 1, deadzone: 0 };

describe('mixJoystick', () => {
  it('centre and deadzone stop', () => {
    expect(mixJoystick(0, 0)).toEqual({ left: 0, right: 0 });
    expect(mixJoystick(0.05, 0.05)).toEqual({ left: 0, right: 0 });
  });
  it('forward drives both sides equally; back reverses', () => {
    expect(mixJoystick(0, 1, linear)).toEqual({ left: 1000, right: 1000 });
    expect(mixJoystick(0, -1, linear)).toEqual({ left: -1000, right: -1000 });
  });
  it('right stick makes the left side faster and preserves the arc when saturated', () => {
    const m = mixJoystick(1, 1, linear);
    expect(m.left).toBe(1000);
    expect(m.right).toBeGreaterThanOrEqual(0);
    expect(m.right).toBeLessThan(m.left);
  });
  it('honours limit and invert', () => {
    expect(mixJoystick(0, 1, { ...linear, limit: 0.5 })).toEqual({ left: 500, right: 500 });
    expect(mixJoystick(0, 1, { ...linear, invertY: true })).toEqual({ left: -1000, right: -1000 });
  });
  it('expo softens small inputs', () => {
    const a = mixJoystick(0, 0.5, { ...DEFAULT_MIX, deadzone: 0 });
    expect(a.left).toBeLessThan(500);
    expect(a.left).toBeGreaterThan(0);
  });
});

describe('mixDpad', () => {
  it('maps directions', () => {
    expect(mixDpad('up')).toEqual({ left: 1000, right: 1000 });
    expect(mixDpad('left', 0.6)).toEqual({ left: -600, right: 600 });
    expect(mixDpad(null)).toEqual({ left: 0, right: 0 });
  });
});
