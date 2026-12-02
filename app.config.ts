import type { ExpoConfig } from 'expo/config';

import appJson from './app.json';

const config: ExpoConfig = {
  ...(appJson.expo as ExpoConfig),
  ios: {
    ...appJson.expo.ios,
    // Personal Team (cuenta gratuita): sirve para simulador y tu iPhone,
    // no para TestFlight / App Store.
    appleTeamId: 'D883C55XK7',
  },
  android: {
    ...appJson.expo.android,
  } as ExpoConfig['android'],
};

export default config;
