// The car's GATT layout (olivaw-fw/olivaw-car/src/tasks/ble.rs). Same service UUID as the
// Hands-On-Robotics car so nRF Connect scripts keep working.

export const DEVICE_NAME_DEFAULT = 'OLIVAW-CAR';
export const CAR_SERVICE = '12345678-1234-5678-1234-56789abcdef0';
export const DRIVE_CHAR = '12345678-1234-5678-1234-56789abcdef1';
export const TELEMETRY_CHAR = '12345678-1234-5678-1234-56789abcdef2';
export const CONTROL_CHAR = '12345678-1234-5678-1234-56789abcdef3';
export const BATTERY_SERVICE = '0000180f-0000-1000-8000-00805f9b34fb';
export const BATTERY_LEVEL_CHAR = '00002a19-0000-1000-8000-00805f9b34fb';
