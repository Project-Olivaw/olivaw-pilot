import { describe, expect, it } from 'vitest';
import { CONTROL, controlBytes, formatDriveFrame } from './frame';

describe('frames', () => {
  it('formats and clamps drive frames', () => {
    expect(formatDriveFrame({ left: 500, right: -250 })).toBe('500,-250\n');
    expect(formatDriveFrame({ left: 2000, right: -2000 })).toBe('1000,-1000\n');
  });
  it('encodes control opcodes like olivaw-proto', () => {
    expect(controlBytes(CONTROL.E_STOP)).toEqual([0x01]);
    expect(controlBytes(CONTROL.SET_MAX_DUTY, 550)).toEqual([0x30, 0x26, 0x02]);
  });
});
