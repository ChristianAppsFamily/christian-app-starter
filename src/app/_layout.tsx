/**
 * Root layout: wraps the app in core providers and decides which screens are
 * reachable (onboarding → main tabs).
 *
 * Add new full-screen or modal routes inside the main <Stack.Protected> block.
 * Keep the guards as they are.
 */
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';

import { useOnboarding } from '@/core/onboarding';
import { AppProviders, useAppReady } from '@/core/providers';

SplashScreen.preventAutoHideAsync();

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

  useEffect(() => {
    if (ready) SplashScreen.hide();
  }, [ready]);

  if (!ready) return null;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* First launch: onboarding slides */}
      <Stack.Protected guard={shouldShowOnboarding}>
        <Stack.Screen name="onboarding" options={{ animation: 'fade' }} />
      </Stack.Protected>

      {/* Main app */}
      <Stack.Protected guard={!shouldShowOnboarding}>
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>
    </Stack>
  );
}
