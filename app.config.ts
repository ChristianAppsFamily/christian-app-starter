/**
 * Native app configuration. Generated from app.brand.ts and .env.
 *
 * You should not need to edit this file for a new app: change app.brand.ts
 * (names, ids, colors, flags) and .env (keys) instead.
 */
import type { ConfigContext, ExpoConfig } from 'expo/config';

import { brand } from './app.brand.ts';

const authEnabled = brand.features.auth !== 'off';

// Google Sign-In on iOS needs the "reversed" iOS client ID as a URL scheme.
// 1234-abc.apps.googleusercontent.com → com.googleusercontent.apps.1234-abc
const googleIosClientId = process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID ?? '';
const googleIosUrlScheme = googleIosClientId
  ? `com.googleusercontent.apps.${googleIosClientId.replace('.apps.googleusercontent.com', '')}`
  : '';
const useGoogleSignIn = authEnabled && brand.features.googleSignIn;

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
    usesAppleSignIn: authEnabled && brand.features.appleSignIn,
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
    // Without an iOS client ID the plugin would fail the build, so it's only added once the key is set.
    ...(useGoogleSignIn && googleIosUrlScheme
      ? [['@react-native-google-signin/google-signin', { iosUrlScheme: googleIosUrlScheme }] as [string, object]]
      : []),
  ],

  experiments: {
    typedRoutes: true,
    reactCompiler: true,
  },

  extra: {
    eas: brand.eas.projectId ? { projectId: brand.eas.projectId } : undefined,
  },
});
