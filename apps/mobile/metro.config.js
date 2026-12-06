const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

// Project root and workspace root
const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, '../..');

// Get Expo's default config
const config = getDefaultConfig(projectRoot);

// ✅ Keep Expo's default watch folders AND add workspace root
config.watchFolders = [
  ...config.watchFolders,
  workspaceRoot,
];

// ✅ Keep Expo's default node modules paths AND add workspace root
config.resolver.nodeModulesPaths = [
  ...config.resolver.nodeModulesPaths,
  path.resolve(workspaceRoot, 'node_modules'),
];

// ✅ Critical: Add 'cjs' to source extensions
config.resolver.sourceExts.push('cjs');

// ✅ Support WASM files for expo-sqlite on web
config.resolver.assetExts.push('wasm');

// ✅ Critical: Disable package exports resolution
// This is REQUIRED for Firebase JS SDK to work in Expo SDK 53+
// Without this, getReactNativePersistence will be undefined
config.resolver.unstable_enablePackageExports = false;

module.exports = config;