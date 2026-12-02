import { useNavigation } from '@react-navigation/native';
import { useEffect } from 'react';

/**
 * Blocks system / gesture back (GO_BACK, POP) while this screen is mounted.
 * Allows REPLACE / NAVIGATE so logout redirects and intentional replaces still work.
 */
export function useBlockBackNavigation() {
  const navigation = useNavigation();

  useEffect(() => {
    const unsubscribe = navigation.addListener('beforeRemove', (event) => {
      const type = event.data.action.type;
      if (type === 'GO_BACK' || type === 'POP') {
        event.preventDefault();
      }
    });

    return unsubscribe;
  }, [navigation]);
}
