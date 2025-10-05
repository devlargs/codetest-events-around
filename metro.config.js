const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config');

const defaultConfig = getDefaultConfig(__dirname);
defaultConfig.resolver = defaultConfig.resolver || {};
defaultConfig.resolver.sourceExts = Array.from(
  new Set([...(defaultConfig.resolver.sourceExts || []), 'cjs']),
);

const config = {};

module.exports = mergeConfig(defaultConfig, config);
