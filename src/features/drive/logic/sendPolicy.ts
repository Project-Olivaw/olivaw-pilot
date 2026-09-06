// When to send a drive frame. Pure.
//
// The car's watchdog coasts 500 ms after the last frame, so the phone streams at a fixed rate
// while connected — including zeros — and stops streaming (letting the watchdog stop the car)
// the moment the app is backgrounded or the link drops.

export interface SendState {
  lastSentMs: number;
  lastLeft: number;
  lastRight: number;
}

export const initialSendState: SendState = { lastSentMs: -Infinity, lastLeft: 0, lastRight: 0 };

/** Send on schedule, or immediately when the command changed by a visible amount. */
export function shouldSend(state: SendState, nowMs: number, left: number, right: number, hz: number): boolean {
  const period = 1000 / Math.max(1, hz);
  const changed = Math.abs(left - state.lastLeft) >= 20 || Math.abs(right - state.lastRight) >= 20;
  return nowMs - state.lastSentMs >= period || (changed && nowMs - state.lastSentMs >= period / 3);
}
