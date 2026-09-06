// The dotted "floor" behind the vehicle hero: the same 1 m grid the dashboard map draws.
import Svg, { Circle, Defs, Pattern, Rect } from 'react-native-svg';

import { useTheme } from './ThemeProvider';

export function DotGrid({ height }: { height: number }) {
  const t = useTheme();
  return (
    <Svg width="100%" height={height} style={{ position: 'absolute', top: 0, left: 0 }}>
      <Defs>
        <Pattern id="dots" width={18} height={18} patternUnits="userSpaceOnUse">
          <Circle cx={1} cy={1} r={1} fill={t.colors.grid} />
        </Pattern>
      </Defs>
      <Rect width="100%" height={height} fill="url(#dots)" />
    </Svg>
  );
}
