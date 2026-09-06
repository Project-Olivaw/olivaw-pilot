import { createContext, useContext, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';

import { darkTheme, lightTheme, type Scheme, type Theme } from './theme';

const ThemeContext = createContext<Theme>(darkTheme);

export type ThemeMode = 'system' | 'light' | 'dark';
export const THEME_MODES: readonly ThemeMode[] = ['system', 'light', 'dark'] as const;

/** Components read tokens here, never from `theme.ts` directly. */
export function useTheme(): Theme {
  return useContext(ThemeContext);
}

export function resolveScheme(mode: ThemeMode, system: string | null | undefined): Scheme {
  if (mode === 'system') return system === 'light' ? 'light' : 'dark';
  return mode;
}

export function ThemeProvider({ mode = 'system', children }: { mode?: ThemeMode; children: ReactNode }) {
  const system = useColorScheme();
  const theme = resolveScheme(mode, system) === 'light' ? lightTheme : darkTheme;
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}
