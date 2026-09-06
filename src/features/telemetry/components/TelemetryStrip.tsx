import { View } from 'react-native';

import { FLAG, hasFlag, type Telemetry } from '@/features/telemetry/logic/decode';
import { StatTile } from '@/ui/StatTile';
import { Text } from '@/ui/Text';
import { useTheme } from '@/ui/ThemeProvider';

function uptime(s: number): string {
  const m = Math.floor(s / 60);
  return m >= 60 ? `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m` : `${m}:${String(s % 60).padStart(2, '0')}`;
}

export function TelemetryStrip({ t }: { t: Telemetry | null }) {
  const theme = useTheme();
  const warn = t ? (hasFlag(t.flags, FLAG.CRITICAL_BATTERY) ? 'Battery critical, driving inhibited' : hasFlag(t.flags, FLAG.LOW_BATTERY) ? 'Battery low, head home' : hasFlag(t.flags, FLAG.UART_OVERRUN) ? 'Lidar UART overrun' : null) : null;
  return (
    <View style={{ gap: theme.spacing.sm }}>
      <View style={{ flexDirection: 'row', gap: theme.spacing.sm }}>
        <StatTile label="Left" value={t ? `${Math.round(t.left / 10)}` : 'n/a'} unit="%" />
        <StatTile label="Right" value={t ? `${Math.round(t.right / 10)}` : 'n/a'} unit="%" />
        <StatTile label="Cap" value={t ? `${Math.round(t.maxDutyPermille / 10)}` : 'n/a'} unit="%" />
        <StatTile label="Uptime" value={t ? uptime(t.uptimeS) : 'n/a'} />
      </View>
      {warn && (
        <Text variant="bodySmall" color={warn.includes('critical') ? 'bad' : 'warn'}>
          {warn}
        </Text>
      )}
    </View>
  );
}
