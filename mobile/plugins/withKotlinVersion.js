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
      contents = contents.replace(/1\.9\.24/g, '1.9.25');
      if (!contents.includes("kotlinVersion = '1.9.25'") && contents.includes('ext {')) {
        contents = contents.replace('ext {', "ext {\n        kotlinVersion = '1.9.25'");
      }
      cfg.modResults.contents = contents;
    }
    return cfg;
  });

  return config;
};
