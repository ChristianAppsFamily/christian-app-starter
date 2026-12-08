import { ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import type { ReactNode } from 'react';

import { AuthProvider, useAuth } from '@/core/auth';
import { OnboardingProvider, useOnboarding } from '@/core/onboarding';
import { AppearanceProvider } from '@/core/settings';
import { useNavigationTheme } from '@/theme';

/**
 * Wraps the whole app with every core provider (theme, settings, onboarding,
 * auth, and in later stages purchases and analytics). Used once, in
 * src/app/_layout.tsx.
 */
export function AppProviders({ children }: { children: ReactNode }) {
  const navigationTheme = useNavigationTheme();
  return (
    <AppearanceProvider>
      <ThemeProvider value={navigationTheme}>
        <OnboardingProvider>
          <AuthProvider>
            {children}
            <StatusBar style="auto" />
          </AuthProvider>
        </OnboardingProvider>
      </ThemeProvider>
    </AppearanceProvider>
  );
}

/** True once everything needed for the first screen has loaded. Hide the splash screen after this. */
export function useAppReady(): boolean {
  const onboarding = useOnboarding();
  const auth = useAuth();
  return onboarding.ready && auth.ready;
}
