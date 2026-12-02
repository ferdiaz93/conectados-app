import * as Application from "expo-application";
import Constants from "expo-constants";

function getMarketingVersion(): string {
  return (
    Application.nativeApplicationVersion ||
    Constants.expoConfig?.version ||
    "0.0.0"
  );
}

function getBuildNumber(): string | null {
  return Application.nativeBuildVersion;
}

/** Marketing version, plus native build in parentheses when available. */
export function getAppVersion(): string {
  const version = getMarketingVersion();
  const build = getBuildNumber();
  return build ? `${version} (${build})` : version;
}
