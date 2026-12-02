import type { ExpoConfig } from 'expo/config';

import appJson from './app.json';

const config: ExpoConfig = {
  ...(appJson.expo as ExpoConfig),
  ios: {
    ...appJson.expo.ios,
    appleTeamId: 'SLCYWP266Y',
  },
  android: {
    ...appJson.expo.android,
  } as ExpoConfig['android'],
  extra: {
    eas: {
      projectId: 'e38db8ec-839b-4d53-ad29-95e379e4e10d',
      backEnd: process.env.BACKEND_URL,
      termsUrl: process.env.TERMS_URL,
      privacyUrl: process.env.PRIVACY_URL,
    },
  },
};

export default config;
