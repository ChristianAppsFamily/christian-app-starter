/**
 * Native app configuration. Generated from app.brand.ts and .env.
 *
 * You should not need to edit this file for a new app: change app.brand.ts
 * (names, ids, colors, flags) and .env (keys) instead.
 */
import type { ConfigContext, ExpoConfig } from 'expo/config';

import { brand } from './app.brand.ts';

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: brand.name,
  slug: brand.slug,
  owner: brand.eas.owner,
  version: brand.version,
  scheme: brand.scheme,
  orientation: 'portrait',
  icon: brand.assets.icon,
  userInterfaceStyle: 'automatic',

  ios: {
    bundleIdentifier: brand.ios.bundleIdentifier,
    appleTeamId: brand.ios.appleTeamId,
    supportsTablet: false,
    config: {
      usesNonExemptEncryption: false,
    },
  },

  android: {
    package: brand.android.package,
    adaptiveIcon: {
      backgroundColor: brand.colors.androidIconBackground,
      foregroundImage: brand.assets.androidIconForeground,
      backgroundImage: brand.assets.androidIconBackground,
      monochromeImage: brand.assets.androidIconMonochrome,
    },
    predictiveBackGestureEnabled: false,
  },

  web: {
    output: 'single',
    favicon: brand.assets.favicon,
  },

  plugins: [
    'expo-router',
    [
      'expo-splash-screen',
      {
        backgroundColor: brand.colors.splashBackground,
        image: brand.assets.splashImage,
        imageWidth: brand.assets.splashImageWidth,
      },
    ],
    ['expo-font', { fonts: brand.fonts.files }],
  ],

  experiments: {
    typedRoutes: true,
    reactCompiler: true,
  },

  extra: {
    eas: brand.eas.projectId ? { projectId: brand.eas.projectId } : undefined,
  },
});
