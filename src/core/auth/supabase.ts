/**
 * The Supabase client. `null` when EXPO_PUBLIC_SUPABASE_URL / _ANON_KEY are
 * not set, so the app still runs (signed out) before Supabase is configured.
 *
 * Use it in screens for data:  `supabase?.from('table').select()`
 */
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { AppState, Platform } from 'react-native';

import { env } from '@/core/config';
import { AsyncStorage } from '@/core/storage';

export const isSupabaseConfigured = Boolean(env.supabaseUrl && env.supabaseAnonKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(env.supabaseUrl, env.supabaseAnonKey, {
      auth: {
        storage: AsyncStorage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
      },
    })
  : null;

// Only refresh the session while the app is in the foreground (Supabase's recommended setup).
if (supabase && Platform.OS !== 'web') {
  AppState.addEventListener('change', (state) => {
    if (state === 'active') supabase.auth.startAutoRefresh();
    else supabase.auth.stopAutoRefresh();
  });
}
