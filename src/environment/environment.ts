import Constants from 'expo-constants';

interface AppEnv {
  projectId: string;
  backEnd?: string;
  termsUrl?: string;
  privacyUrl?: string;
}

const environment = (Constants.expoConfig?.extra?.eas ?? {}) as AppEnv;

if (!environment.backEnd) {
  console.warn("[env] backEnd no definido: revisá las EAS env vars del perfil");
}

export default environment;
