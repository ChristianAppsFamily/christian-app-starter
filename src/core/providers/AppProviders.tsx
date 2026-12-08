import { ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import type { ReactNode } from 'react';

import { OnboardingProvider, useOnboarding } from '@/core/onboarding';
import { AppearanceProvider } from '@/core/settings';
import { useNavigationTheme } from '@/theme';

/**
 * Wraps the whole app with every core provider (theme, settings, onboarding,
 * and in later stages auth, purchases, analytics). Used once, in
 * src/app/_layout.tsx.
 */
export function AppProviders({ children }: { children: ReactNode }) {
  const navigationTheme = useNavigationTheme();
  return (
    <AppearanceProvider>
      <ThemeProvider value={navigationTheme}>
        <OnboardingProvider>
          {children}
          <StatusBar style="auto" />
        </OnboardingProvider>
      </ThemeProvider>
    </AppearanceProvider>
  );
}

/** True once everything needed for the first screen has loaded. Hide the splash screen after this. */
export function useAppReady(): boolean {
  const onboarding = useOnboarding();
  return onboarding.ready;
}
