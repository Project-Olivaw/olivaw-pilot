import type { LinkState } from '@/features/ble/transport';
import { Pill } from '@/ui/Pill';

const label: Record<LinkState, string> = {
  disconnected: 'offline',
  scanning: 'scanning',
  connecting: 'connecting',
  connected: 'linked',
  error: 'error',
};

export function LinkPill({ state, rssi }: { state: LinkState; rssi?: number | undefined }) {
  const tone = state === 'connected' ? 'good' : state === 'error' ? 'bad' : state === 'disconnected' ? 'neutral' : 'warn';
  return (
    <Pill tone={tone} dot>
      {label[state]}
      {state === 'connected' && rssi !== undefined ? ` · ${rssi} dBm` : ''}
    </Pill>
  );
}
