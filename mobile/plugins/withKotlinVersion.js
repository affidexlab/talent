const { withGradleProperties, withProjectBuildGradle } = require('@expo/config-plugins');

module.exports = function withKotlinVersion(config) {
  config = withGradleProperties(config, (cfg) => {
    const keys = ['android.kotlinVersion', 'kotlinVersion'];
    cfg.modResults = cfg.modResults.filter(
      (item) => !(item.type === 'property' && keys.includes(item.key))
    );
    for (const key of keys) {
      cfg.modResults.push({ type: 'property', key, value: '1.9.25' });
    }
    return cfg;
  });

  config = withProjectBuildGradle(config, (cfg) => {
    if (cfg.modResults.language === 'groovy') {
      let contents = cfg.modResults.contents;
      // 1. Force explicit Kotlin 1.9.25 gradle plugin version (overrides RN 0.76 libs.versions.toml 1.9.24)
      contents = contents.replace(
        /classpath\(['"]org\.jetbrains\.kotlin:kotlin-gradle-plugin['"]\)/g,
        "classpath('org.jetbrains.kotlin:kotlin-gradle-plugin:1.9.25')"
      );
      contents = contents.replace(/1\.9\.24/g, '1.9.25');

      // 2. Also add Compose Compiler compatibility check safeguard across all subprojects
      const safeguard = `
allprojects {
    tasks.withType(org.jetbrains.kotlin.gradle.tasks.KotlinCompile).configureEach {
        kotlinOptions {
            freeCompilerArgs += [
                "-P",
                "plugin:androidx.compose.compiler.plugins.kotlin:suppressKotlinVersionCompatibilityCheck=1.9.24"
            ]
        }
    }
}
`;
      if (!contents.includes('suppressKotlinVersionCompatibilityCheck')) {
        contents += safeguard;
      }
      cfg.modResults.contents = contents;
    }
    return cfg;
  });

  return config;
};
