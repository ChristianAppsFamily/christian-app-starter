import { createContext, use, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';

import { features } from '@/core/config';
import { storage } from '@/core/storage';

const STORAGE_KEY = 'onboarding.completed';

type OnboardingState = {
  /** False until the saved value has been read from storage. */
  ready: boolean;
  /** True when the onboarding slides should be shown. */
  shouldShowOnboarding: boolean;
  /** Mark onboarding as done (call from "Skip" or "Get started"). */
  completeOnboarding: () => Promise<void>;
  /** Show onboarding again on next render (handy for testing). */
  resetOnboarding: () => Promise<void>;
};

const OnboardingContext = createContext<OnboardingState | null>(null);

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(!features.onboarding);
  const [completed, setCompleted] = useState(true);

  useEffect(() => {
    if (!features.onboarding) return;
    storage.get(STORAGE_KEY, false).then((value) => {
      setCompleted(value);
      setReady(true);
    });
  }, []);

  const completeOnboarding = useCallback(async () => {
    setCompleted(true);
    await storage.set(STORAGE_KEY, true);
  }, []);

  const resetOnboarding = useCallback(async () => {
    setCompleted(false);
    await storage.remove(STORAGE_KEY);
  }, []);

  const value = useMemo(
    () => ({
      ready,
      shouldShowOnboarding: features.onboarding && !completed,
      completeOnboarding,
      resetOnboarding,
    }),
    [ready, completed, completeOnboarding, resetOnboarding],
  );

  return <OnboardingContext value={value}>{children}</OnboardingContext>;
}

export function useOnboarding(): OnboardingState {
  const ctx = use(OnboardingContext);
  if (!ctx) throw new Error('useOnboarding must be used inside <AppProviders>');
  return ctx;
}
