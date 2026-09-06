import { describe, expect, it } from 'vitest';
import { initialSendState, shouldSend } from './sendPolicy';

describe('shouldSend', () => {
  it('streams at the configured rate', () => {
    const s = { lastSentMs: 1000, lastLeft: 0, lastRight: 0 };
    expect(shouldSend(s, 1030, 0, 0, 20)).toBe(false);
    expect(shouldSend(s, 1050, 0, 0, 20)).toBe(true);
  });
  it('sends early on a real change but not on jitter', () => {
    const s = { lastSentMs: 1000, lastLeft: 0, lastRight: 0 };
    expect(shouldSend(s, 1020, 300, 300, 20)).toBe(true);
    expect(shouldSend(s, 1020, 5, 5, 20)).toBe(false);
  });
  it('first send is immediate', () => {
    expect(shouldSend(initialSendState, 0, 0, 0, 20)).toBe(true);
  });
});
