// The BLE link to one car: scan by service, connect, subscribe to telemetry, write drive and
// control frames. Observable-class pattern; React reads it through the store in `store.ts`.

import { Platform } from 'react-native';
import type { Device, Subscription } from 'react-native-ble-plx';

import { asciiToBase64, fromBase64, toBase64 } from '@/features/telemetry/logic/base64';
import { decodeTelemetry, type Telemetry } from '@/features/telemetry/logic/decode';
import type { DriveCommand } from '@/features/drive/logic/mix';
import { controlBytes, formatDriveFrame } from '@/features/drive/logic/frame';
import { CAR_SERVICE, CONTROL_CHAR, DRIVE_CHAR, TELEMETRY_CHAR } from './logic/uuids';
import { getBleManager } from './manager';

export type LinkState = 'disconnected' | 'scanning' | 'connecting' | 'connected' | 'error';

export interface LinkStatus {
  state: LinkState;
  detail?: string;
  error?: string;
  rssi?: number;
}

export interface TransportEvents {
  status(s: LinkStatus): void;
  telemetry(t: Telemetry): void;
}

const SCAN_TIMEOUT_MS = 10_000;

export class CarLink {
  private device: Device | null = null;
  private telemetrySub: Subscription | null = null;
  private status: LinkStatus = { state: 'disconnected' };

  constructor(
    private readonly deviceName: string,
    private readonly events: TransportEvents,
  ) {}

  getStatus(): LinkStatus {
    return this.status;
  }

  async connect(): Promise<void> {
    if (Platform.OS === 'android') {
      const { PermissionsAndroid } = await import('react-native');
      const granted = await PermissionsAndroid.requestMultiple([
        PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
        PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      ]);
      if (Object.values(granted).some((g) => g !== PermissionsAndroid.RESULTS.GRANTED)) {
        this.set({ state: 'error', error: 'Bluetooth permission denied' });
        return;
      }
    }
    this.set({ state: 'scanning', detail: `looking for ${this.deviceName}` });
    let found: Device | null;
    try {
      found = await this.scan();
    } catch (e) {
      this.fail(e);
      return;
    }
    if (!found) {
      this.set({ state: 'error', error: `${this.deviceName} not found — is the car on and advertising?` });
      return;
    }
    this.set({ state: 'connecting', detail: found.name ?? found.id });
    try {
      const connected = await found.connect({ requestMTU: 185 });
      await connected.discoverAllServicesAndCharacteristics();
      this.device = connected;
      connected.onDisconnected(() => {
        this.teardown();
        if (this.status.state !== 'error') this.set({ state: 'disconnected', detail: 'car disconnected' });
      });
      this.telemetrySub = connected.monitorCharacteristicForService(CAR_SERVICE, TELEMETRY_CHAR, (err, ch) => {
        if (err) {
          if (this.device) this.set({ ...this.status, state: 'error', error: err.message });
          return;
        }
        if (!ch?.value) return;
        const t = decodeTelemetry(fromBase64(ch.value));
        if (t) this.events.telemetry(t);
      });
      this.set({ state: 'connected', detail: connected.name ?? connected.id });
      void this.pollRssi();
    } catch (e) {
      this.fail(e);
    }
  }

  async disconnect(): Promise<void> {
    const d = this.device;
    this.teardown();
    if (d) {
      try {
        await d.cancelConnection();
      } catch {
        // best effort
      }
    }
    this.set({ state: 'disconnected' });
  }

  /** Fire-and-forget drive frame. */
  sendDrive(cmd: DriveCommand): void {
    this.write(DRIVE_CHAR, asciiToBase64(formatDriveFrame(cmd)));
  }

  sendControl(op: number, permille?: number): void {
    this.write(CONTROL_CHAR, toBase64(controlBytes(op, permille)));
  }

  private write(char: string, payload: string) {
    const d = this.device;
    if (!d) return;
    void d.writeCharacteristicWithoutResponseForService(CAR_SERVICE, char, payload).catch((e: unknown) => {
      const msg = e instanceof Error ? e.message : String(e);
      this.set({ ...this.status, state: 'error', error: msg });
    });
  }

  private scan(): Promise<Device | null> {
    const manager = getBleManager();
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        manager.stopDeviceScan();
        resolve(null);
      }, SCAN_TIMEOUT_MS);
      manager.startDeviceScan([CAR_SERVICE], { allowDuplicates: false }, (err, device) => {
        if (err) {
          clearTimeout(timer);
          manager.stopDeviceScan();
          reject(err);
          return;
        }
        const name = device?.name ?? device?.localName;
        if (device && (name === this.deviceName || !this.deviceName)) {
          clearTimeout(timer);
          manager.stopDeviceScan();
          resolve(device);
        }
      });
    });
  }

  private async pollRssi() {
    while (this.device) {
      try {
        const d = await this.device.readRSSI();
        this.set({ ...this.status, rssi: d.rssi ?? undefined });
      } catch {
        return;
      }
      await new Promise((r) => setTimeout(r, 2000));
    }
  }

  private teardown() {
    this.telemetrySub?.remove();
    this.telemetrySub = null;
    this.device = null;
  }

  private fail(e: unknown) {
    this.teardown();
    this.set({ state: 'error', error: e instanceof Error ? e.message : String(e) });
  }

  private set(s: LinkStatus) {
    this.status = s;
    this.events.status(s);
  }
}
