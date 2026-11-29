const { withGradleProperties } = require('@expo/config-plugins');

module.exports = function withKotlinVersion(config) {
  return withGradleProperties(config, (cfg) => {
    cfg.modResults = cfg.modResults.filter(
      (item) => !(item.type === 'property' && item.key === 'android.kotlinVersion')
    );
    cfg.modResults.push({
      type: 'property',
      key: 'android.kotlinVersion',
      value: '1.9.25',
    });
    return cfg;
  });
};
