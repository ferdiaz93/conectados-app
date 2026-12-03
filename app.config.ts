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
  extra: {
    eas: {
      projectId: 'aeee4001-7d53-4fe3-af0e-12a364d36f7e',
    },
  },
};

export default config;
