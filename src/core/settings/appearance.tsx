import { createContext, use, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Appearance, Platform } from 'react-native';

import { storage } from '@/core/storage';

export type AppearancePreference = 'system' | 'light' | 'dark';

const STORAGE_KEY = 'settings.appearance';

type AppearanceState = {
  preference: AppearancePreference;
  setPreference: (pref: AppearancePreference) => void;
};

const AppearanceContext = createContext<AppearanceState | null>(null);

function apply(pref: AppearancePreference) {
  // Overrides the color scheme app-wide, so `useColorScheme()` / `useTheme()` follow it.
  if (Platform.OS === 'web' || typeof Appearance.setColorScheme !== 'function') return;
  Appearance.setColorScheme(pref === 'system' ? 'auto' : pref);
}

/** Lets the user pick System / Light / Dark. Saved between launches. */
export function AppearanceProvider({ children }: { children: ReactNode }) {
  const [preference, setPreferenceState] = useState<AppearancePreference>('system');

  useEffect(() => {
    storage.get<AppearancePreference>(STORAGE_KEY, 'system').then((pref) => {
      setPreferenceState(pref);
      apply(pref);
    });
  }, []);

  const setPreference = useCallback((pref: AppearancePreference) => {
    setPreferenceState(pref);
    apply(pref);
    void storage.set(STORAGE_KEY, pref);
  }, []);

  const value = useMemo(() => ({ preference, setPreference }), [preference, setPreference]);
  return <AppearanceContext value={value}>{children}</AppearanceContext>;
}

export function useAppearance(): AppearanceState {
  const ctx = use(AppearanceContext);
  if (!ctx) throw new Error('useAppearance must be used inside <AppProviders>');
  return ctx;
}
