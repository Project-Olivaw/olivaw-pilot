import type { LinkState } from '@/features/ble/transport';
import { Chip } from '@/ui/Chip';

const label: Record<LinkState, string> = { disconnected: 'Not linked', scanning: 'Scanning', connecting: 'Connecting', connected: 'Linked', error: 'Error' };

export function LinkPill({ state, rssi }: { state: LinkState; rssi?: number | undefined }) {
  const tone = state === 'connected' ? 'good' : state === 'error' ? 'bad' : state === 'disconnected' ? 'neutral' : 'warn';
  return (
    <Chip tone={tone} live>
      {label[state]}
      {state === 'connected' && rssi !== undefined ? ` ${rssi} dBm` : ''}
    </Chip>
  );
}
