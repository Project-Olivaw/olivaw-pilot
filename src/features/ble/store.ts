// Link + telemetry state for the UI, and the single CarLink instance.

import { create } from 'zustand';

import type { DriveCommand } from '@/features/drive/logic/mix';
import { CONTROL } from '@/features/drive/logic/frame';
import type { Telemetry } from '@/features/telemetry/logic/decode';
import { CarLink, type LinkStatus } from './transport';

interface CarState {
  link: LinkStatus;
  telemetry: Telemetry | null;
  telemetryAt: number;
  lastCommand: DriveCommand;
  connect(deviceName: string): Promise<void>;
  disconnect(): Promise<void>;
  drive(cmd: DriveCommand): void;
  estop(): void;
  clear(): void;
  lidar(on: boolean): void;
  uplink(on: boolean): void;
  setMaxDuty(permille: number): void;
}

let link: CarLink | null = null;

export const useCar = create<CarState>((set, get) => ({
  link: { state: 'disconnected' },
  telemetry: null,
  telemetryAt: 0,
  lastCommand: { left: 0, right: 0 },
  connect: async (deviceName) => {
    if (link) await link.disconnect();
    link = new CarLink(deviceName, {
      status: (s) => set({ link: s }),
      telemetry: (t) => set({ telemetry: t, telemetryAt: Date.now() }),
    });
    await link.connect();
  },
  disconnect: async () => {
    await link?.disconnect();
    link = null;
    set({ telemetry: null });
  },
  drive: (cmd) => {
    if (get().link.state !== 'connected') return;
    set({ lastCommand: cmd });
    link?.sendDrive(cmd);
  },
  estop: () => link?.sendControl(CONTROL.E_STOP),
  clear: () => link?.sendControl(CONTROL.CLEAR),
  lidar: (on) => link?.sendControl(on ? CONTROL.LIDAR_ON : CONTROL.LIDAR_OFF),
  uplink: (on) => link?.sendControl(on ? CONTROL.UPLINK_ON : CONTROL.UPLINK_OFF),
  setMaxDuty: (permille) => link?.sendControl(CONTROL.SET_MAX_DUTY, permille),
}));
