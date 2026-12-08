/**
 * ============================================================================
 *  APP BRAND — the ONLY file you should need to edit to start a new app.
 * ============================================================================
 *
 * Everything that changes from one app to the next lives here: names, store
 * identifiers, colors, icons, links and feature flags.
 *
 * - app.config.ts reads this file to build the native app config.
 * - src/theme reads the colors and fonts.
 * - src/core reads the links and feature flags.
 *
 * Secrets and API keys do NOT go here. They go in `.env` (see `.env.example`).
 *
 * Keep this file free of imports so it can be loaded by app.config.ts at
 * build time.
 */

export const brand = {
  // ---------------------------------------------------------------------------
  // Identity
  // ---------------------------------------------------------------------------

  /** Name shown under the app icon and in the UI. Keep it short (≤ 30 chars). */
  name: 'Christian App Starter',

  /** URL-safe id. Must match the project slug on expo.dev. */
  slug: 'christian-app-starter',

  /** Deep link scheme, e.g. `myapp://`. Lowercase letters only. */
  scheme: 'christianappstarter',

  /** Marketing version shown in the stores. Bump for each store release. */
  version: '1.0.0',

  // ---------------------------------------------------------------------------
  // Store identifiers
  // ---------------------------------------------------------------------------

  ios: {
    /** Reverse-domain bundle ID. Must match App Store Connect. Never change after release. */
    bundleIdentifier: 'com.christappsfamily.starter',
    /** Apple Developer Team ID (shared by every app in the account). */
    appleTeamId: 'Z96AAJY9NG',
    /** Numeric App Store ID (from App Store Connect → App Information). Used for "Rate the app". Fill in once the app is created. */
    appStoreId: '',
  },

  android: {
    /** Java-style package name. Must match Google Play. Never change after release. */
    package: 'com.christappsfamily.starter',
  },

  // ---------------------------------------------------------------------------
  // Expo / EAS
  // ---------------------------------------------------------------------------

  eas: {
    /** Expo account that owns the project. */
    owner: 'christappsfamily',
    /**
     * EAS project ID. Run `npx eas-cli@latest init` once per app and paste the
     * ID it prints here (also visible on expo.dev → Project settings).
     */
    projectId: '',
  },

  // ---------------------------------------------------------------------------
  // Look & feel (read by src/theme)
  // ---------------------------------------------------------------------------

  colors: {
    /** Main brand color: buttons, active tab, links. */
    primary: '#3B5BDB',
    /** Text/icon color drawn on top of `primary`. */
    onPrimary: '#FFFFFF',
    /** Secondary highlight color. */
    accent: '#E0A43B',

    light: {
      background: '#FFFFFF',
      surface: '#F4F5FA',
      text: '#15161C',
      textMuted: '#62646F',
      border: '#E3E5EE',
    },
    dark: {
      background: '#0D0E12',
      surface: '#1A1C23',
      text: '#F4F5F8',
      textMuted: '#A2A5B1',
      border: '#2A2D36',
    },

    /** Background color behind the splash image. */
    splashBackground: '#3B5BDB',
    /** Background color behind the Android adaptive icon foreground. */
    androidIconBackground: '#3B5BDB',
  },

  fonts: {
    /**
     * Custom font files to embed in the native app, e.g.
     * ['./assets/fonts/Inter-Regular.ttf', './assets/fonts/Inter-Bold.ttf'].
     * Leave empty to use the system font.
     */
    files: [] as string[],
    /** Font family names to use (the font's internal name). `undefined` = system font. */
    regular: undefined as string | undefined,
    bold: undefined as string | undefined,
  },

  /** Paths are relative to the project root. Replace the files, keep the sizes. */
  assets: {
    /** 1024×1024 PNG, no transparency. */
    icon: './assets/images/icon.png',
    /** Android adaptive icon layers, 1024×1024 PNG. */
    androidIconForeground: './assets/images/android-icon-foreground.png',
    androidIconBackground: './assets/images/android-icon-background.png',
    androidIconMonochrome: './assets/images/android-icon-monochrome.png',
    /** Centered splash logo, transparent PNG. */
    splashImage: './assets/images/splash-icon.png',
    splashImageWidth: 120,
    favicon: './assets/images/favicon.png',
  },

  // ---------------------------------------------------------------------------
  // Links (shown in Settings and the paywall, required by the stores)
  // ---------------------------------------------------------------------------

  links: {
    privacyPolicyUrl: 'https://example.com/privacy',
    termsUrl: 'https://example.com/terms',
    supportEmail: 'support@example.com',
  },

  // ---------------------------------------------------------------------------
  // Feature flags
  // ---------------------------------------------------------------------------

  features: {
    /** Show the onboarding slides on first launch. */
    onboarding: true,
    /**
     * Account / sign-in mode:
     * - 'required': users must sign in before using the app.
     * - 'optional': app works signed out; sign-in is offered in Settings.
     * - 'off':      no accounts at all (hides sign-in and account deletion).
     */
    auth: 'optional' as 'required' | 'optional' | 'off',
    /** Sign-in methods offered on the sign-in screen (email is always on when auth isn't 'off'). */
    appleSignIn: true,
    googleSignIn: true,
    /** Show AdMob ads to non-premium users. */
    ads: true,
    /** Enable the RevenueCat paywall and premium features. */
    paywall: true,
  },

  // ---------------------------------------------------------------------------
  // Subscriptions (RevenueCat)
  // ---------------------------------------------------------------------------

  purchases: {
    /** RevenueCat entitlement identifier that unlocks premium. */
    entitlementId: 'premium',
  },
};

export type Brand = typeof brand;
