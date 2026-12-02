const { withDangerousMod } = require('expo/config-plugins');
const fs = require('fs');
const path = require('path');

const MARKER = '// nvm/fnm: el daemon de Gradle no hereda el PATH del shell interactivo';

/**
 * En Mac con nvm, `settings.gradle` generado por prebuild llama a `node` directo
 * y el daemon de Gradle falla. Resolvemos el path vía login shell (`which node`).
 */
function withAndroidNvmNode(config) {
  return withDangerousMod(config, [
    'android',
    async (config) => {
      const settingsPath = path.join(
        config.modRequest.platformProjectRoot,
        'settings.gradle',
      );
      let contents = await fs.promises.readFile(settingsPath, 'utf8');

      if (contents.includes(MARKER)) {
        return config;
      }

      if (!contents.includes('commandLine("node",')) {
        return config;
      }

      const nodeResolveBlock = `pluginManagement {
  ${MARKER}
  def nodePath = providers.exec {
    commandLine("sh", "-l", "-c", "which node")
  }.standardOutput.asText.get().trim()

  def reactNativeGradlePlugin = new File(
    providers.exec {
      workingDir(rootDir)
      commandLine(nodePath, "--print", "require.resolve('@react-native/gradle-plugin/package.json', { paths: [require.resolve('react-native/package.json')] })")
    }.standardOutput.asText.get().trim()
  ).getParentFile().absolutePath
  includeBuild(reactNativeGradlePlugin)
  
  def expoPluginsPath = new File(
    providers.exec {
      workingDir(rootDir)
      commandLine(nodePath, "--print", "require.resolve('expo-modules-autolinking/package.json', { paths: [require.resolve('expo/package.json')] })")
    }.standardOutput.asText.get().trim(),
    "../android/expo-gradle-plugin"
  ).absolutePath
  includeBuild(expoPluginsPath)
}`;

      contents = contents.replace(
        /pluginManagement \{[\s\S]*?\n\}/,
        nodeResolveBlock,
      );

      await fs.promises.writeFile(settingsPath, contents);
      return config;
    },
  ]);
}

module.exports = withAndroidNvmNode;
