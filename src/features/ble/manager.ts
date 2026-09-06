import { BleManager } from 'react-native-ble-plx';

let manager: BleManager | null = null;

/** One BleManager for the whole app (creating several leaks native state). */
export function getBleManager(): BleManager {
  manager ??= new BleManager();
  return manager;
}
