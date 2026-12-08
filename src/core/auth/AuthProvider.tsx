import type { Session, User } from '@supabase/supabase-js';
import * as Linking from 'expo-linking';
import { createContext, use, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';

import { features } from '@/core/config';

import { createSessionFromUrl } from './deepLinks';
import { getAppleCredential, getGoogleIdToken, signOutOfGoogle } from './social';
import { isSupabaseConfigured, supabase } from './supabase';

export type AuthState = {
  /** False until the saved session has been loaded. */
  ready: boolean;
  session: Session | null;
  user: User | null;
  /** True when Supabase keys are set in .env. */
  isConfigured: boolean;
  /** True when the user must sign in before using the app (auth: 'required' and signed out). */
  mustSignIn: boolean;

  signInWithEmail: (email: string, password: string) => Promise<void>;
  /** Returns `needsConfirmation: true` when Supabase sent a confirmation email instead of signing in. */
  signUpWithEmail: (email: string, password: string) => Promise<{ needsConfirmation: boolean }>;
  sendPasswordReset: (email: string) => Promise<void>;
  updatePassword: (password: string) => Promise<void>;
  signInWithApple: () => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  /** Permanently deletes the account (Supabase edge function `delete-account`) and signs out. */
  deleteAccount: () => Promise<void>;
};

const AuthContext = createContext<AuthState | null>(null);

function requireClient() {
  if (!supabase) {
    throw new Error('Sign-in is not set up yet. Add your Supabase keys to .env.');
  }
  return supabase;
}

/** Where email links (confirm sign-up, reset password) send the user back to. */
const emailRedirectTo = () => Linking.createURL('/');
const resetRedirectTo = () => Linking.createURL('/reset-password');

export function AuthProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(!isSupabaseConfigured);
  const [session, setSession] = useState<Session | null>(null);

  // Load the saved session and keep it in sync.
  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setReady(true);
    });
    const { data } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  // Handle email links (sign-up confirmation, password reset) that open the app.
  useEffect(() => {
    if (!supabase) return;
    const handle = (url: string | null) => {
      if (url) createSessionFromUrl(url).catch((e) => console.warn('[auth] email link failed:', e));
    };
    Linking.getInitialURL().then(handle);
    const sub = Linking.addEventListener('url', ({ url }) => handle(url));
    return () => sub.remove();
  }, []);

  const signInWithEmail = useCallback(async (email: string, password: string) => {
    const { error } = await requireClient().auth.signInWithPassword({ email: email.trim(), password });
    if (error) throw error;
  }, []);

  const signUpWithEmail = useCallback(async (email: string, password: string) => {
    const { data, error } = await requireClient().auth.signUp({
      email: email.trim(),
      password,
      options: { emailRedirectTo: emailRedirectTo() },
    });
    if (error) throw error;
    return { needsConfirmation: !data.session };
  }, []);

  const sendPasswordReset = useCallback(async (email: string) => {
    const { error } = await requireClient().auth.resetPasswordForEmail(email.trim(), {
      redirectTo: resetRedirectTo(),
    });
    if (error) throw error;
  }, []);

  const updatePassword = useCallback(async (password: string) => {
    const { error } = await requireClient().auth.updateUser({ password });
    if (error) throw error;
  }, []);

  const signInWithApple = useCallback(async () => {
    const client = requireClient();
    const { idToken, fullName } = await getAppleCredential();
    const { error } = await client.auth.signInWithIdToken({ provider: 'apple', token: idToken });
    if (error) throw error;
    if (fullName) await client.auth.updateUser({ data: { full_name: fullName } });
  }, []);

  const signInWithGoogle = useCallback(async () => {
    const client = requireClient();
    const idToken = await getGoogleIdToken();
    const { error } = await client.auth.signInWithIdToken({ provider: 'google', token: idToken });
    if (error) throw error;
  }, []);

  const signOut = useCallback(async () => {
    await signOutOfGoogle();
    if (supabase) await supabase.auth.signOut();
  }, []);

  const deleteAccount = useCallback(async () => {
    const client = requireClient();
    const { error } = await client.functions.invoke('delete-account', { method: 'POST' });
    if (error) {
      throw new Error('We could not delete your account. Please try again or contact support.');
    }
    await signOutOfGoogle();
    // The user no longer exists on the server, so only clear the local session.
    await client.auth.signOut({ scope: 'local' });
  }, []);

  const value = useMemo<AuthState>(
    () => ({
      ready,
      session,
      user: session?.user ?? null,
      isConfigured: isSupabaseConfigured,
      mustSignIn: features.auth === 'required' && !session,
      signInWithEmail,
      signUpWithEmail,
      sendPasswordReset,
      updatePassword,
      signInWithApple,
      signInWithGoogle,
      signOut,
      deleteAccount,
    }),
    [
      ready,
      session,
      signInWithEmail,
      signUpWithEmail,
      sendPasswordReset,
      updatePassword,
      signInWithApple,
      signInWithGoogle,
      signOut,
      deleteAccount,
    ],
  );

  return <AuthContext value={value}>{children}</AuthContext>;
}

/** Current user/session and auth actions. Works in any screen. */
export function useAuth(): AuthState {
  const ctx = use(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AppProviders>');
  return ctx;
}
