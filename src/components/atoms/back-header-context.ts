import { createContext, useContext } from 'react';
import type { SharedValue } from 'react-native-reanimated';

export type BackHeaderContextValue = {
  scrollY: SharedValue<number>;
  headerHeight: number;
};

export const BackHeaderContext = createContext<BackHeaderContextValue | null>(null);

export function useBackHeaderContext(): BackHeaderContextValue | null {
  return useContext(BackHeaderContext);
}
