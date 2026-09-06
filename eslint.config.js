// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const prettier = require('eslint-config-prettier');

module.exports = defineConfig([
  expoConfig,
  prettier,
  { ignores: ['dist/*', '.expo/*', 'node_modules/*', 'assets/*', 'ios/*', 'android/*'] },
  {
    // Pure logic: no React, no Expo, no react-native. Vitest runs these on node.
    files: ['src/**/logic/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        { patterns: ['react', 'react-native', 'react-native/*', 'expo', 'expo-*', 'react-native-*'] },
      ],
    },
  },
]);
