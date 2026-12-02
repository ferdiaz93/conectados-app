import { InteractionManager } from "react-native";

/**
 * iOS cannot present two native modals at once (RN `Modal` + Share sheet,
 * another `Modal`, etc.). The second UI often never appears and the first
 * overlay stops receiving touches.
 */
const AFTER_NATIVE_MODAL_MS = 400;

export function runAfterNativeModalDismiss(action: () => void): void {
  InteractionManager.runAfterInteractions(() => {
    setTimeout(action, AFTER_NATIVE_MODAL_MS);
  });
}
