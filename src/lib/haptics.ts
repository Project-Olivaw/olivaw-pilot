import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

let enabled = true;
export function setHapticsEnabled(v: boolean) {
  enabled = v;
}
const supported = Platform.OS === 'ios' || Platform.OS === 'android';
function safe(fn: () => Promise<unknown>) {
  if (!enabled || !supported) return;
  void fn().catch(() => {});
}
export function tapFeedback() {
  safe(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light));
}
export function impactHeavy() {
  safe(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy));
}
export function warningFeedback() {
  safe(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning));
}
export function successFeedback() {
  safe(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success));
}
