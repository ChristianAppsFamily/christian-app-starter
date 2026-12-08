/**
 * Root layout: wraps the app in core providers and decides which screens are
 * reachable:
 *   1. onboarding (first launch only)
 *   2. sign-in (full screen when login is required; a dismissable sheet when optional)
 *   3. the main tabs
 *
 * Add new full-screen or modal routes inside the "Main app" block.
 * Keep the guards as they are.
 */
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';

import { useAuth } from '@/core/auth';
import { features } from '@/core/config';
import { useOnboarding } from '@/core/onboarding';
import { AppProviders, useAppReady } from '@/core/providers';

SplashScreen.preventAutoHideAsync();

/** The main tabs are the default screen whenever they're available. */
export const unstable_settings = { anchor: '(tabs)' };

export default function RootLayout() {
  return (
    <AppProviders>
      <RootNavigator />
    </AppProviders>
  );
}

function RootNavigator() {
  const ready = useAppReady();
  const { shouldShowOnboarding } = useOnboarding();
  const { session, mustSignIn } = useAuth();

  useEffect(() => {
    if (ready) SplashScreen.hide();
  }, [ready]);

  if (!ready) return null;

  const canUseApp = !shouldShowOnboarding && !mustSignIn;
  // Required: only while signed out. Optional: always (the sheet closes itself after sign-in).
  const canSignIn =
    !shouldShowOnboarding &&
    (features.auth === 'optional' || (features.auth === 'required' && !session));

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* 1. First launch: onboarding slides */}
      <Stack.Protected guard={shouldShowOnboarding}>
        <Stack.Screen name="onboarding" options={{ animation: 'fade' }} />
      </Stack.Protected>

      {/* 3. Main app */}
      <Stack.Protected guard={canUseApp}>
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>

      {/* 2. Sign-in / create account */}
      <Stack.Protected guard={canSignIn}>
        <Stack.Screen
          name="(auth)"
          options={{ presentation: mustSignIn ? 'card' : 'modal', animation: mustSignIn ? 'fade' : undefined }}
        />
      </Stack.Protected>

      {/* Opened from the password-reset email. Always reachable. */}
      <Stack.Screen name="reset-password" />
    </Stack>
  );
}
