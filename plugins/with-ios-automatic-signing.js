const { withXcodeProject } = require('expo/config-plugins');

/**
 * Asegura signing Automatic en el target de la app.
 * Sin esto, expo run:ios a veces falla con "Automatic signing is disabled".
 */
function withIosAutomaticSigning(config) {
  return withXcodeProject(config, (config) => {
    const project = config.modResults;
    const configurations = project.pbxXCBuildConfigurationSection();

    for (const key of Object.keys(configurations)) {
      const buildSettings = configurations[key]?.buildSettings;
      if (!buildSettings?.PRODUCT_BUNDLE_IDENTIFIER) continue;

      buildSettings.CODE_SIGN_STYLE = '"Automatic"';
      buildSettings.CODE_SIGN_IDENTITY = '"Apple Development"';
    }

    return config;
  });
}

module.exports = withIosAutomaticSigning;
