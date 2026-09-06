import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';

import type { ThemeMode } from '@/ui/ThemeProvider';

export type ControlMode = 'joystick' | 'dpad';

export interface Settings {
  deviceName: string;
  controlMode: ControlMode;
  sendHz: number;
  deadzone: number;
  expo: number;
  invertY: boolean;
  /** Phone-side limit 0..1; the car has its own duty cap on top. */
  speedLimit: number;
  keepAwake: boolean;
  haptics: boolean;
  themeMode: ThemeMode;
}

export const DEFAULT_SETTINGS: Settings = {
  deviceName: 'OLIVAW-CAR',
  controlMode: 'joystick',
  sendHz: 20,
  deadzone: 0.08,
  expo: 1.6,
  invertY: false,
  speedLimit: 1,
  keepAwake: true,
  haptics: true,
  themeMode: 'system',
};

const KEY = '@olivaw/pilot/settings/v1';

interface SettingsState {
  settings: Settings;
  hydrated: boolean;
  hydrate(): Promise<void>;
  update(patch: Partial<Settings>): void;
}

export const useSettings = create<SettingsState>((set, get) => ({
  settings: DEFAULT_SETTINGS,
  hydrated: false,
  hydrate: async () => {
    try {
      const raw = await AsyncStorage.getItem(KEY);
      if (raw) set({ settings: { ...DEFAULT_SETTINGS, ...(JSON.parse(raw) as Partial<Settings>) } });
    } catch {
      // Defaults are fine.
    } finally {
      set({ hydrated: true });
    }
  },
  update: (patch) => {
    const settings = { ...get().settings, ...patch };
    set({ settings });
    void AsyncStorage.setItem(KEY, JSON.stringify(settings)).catch(() => {});
  },
}));
