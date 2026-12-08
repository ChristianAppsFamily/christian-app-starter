/**
 * Sign in / create account. Email + password, Sign in with Apple (iOS) and
 * Google. Which buttons show is controlled by `features` in app.brand.ts and
 * the keys in .env.
 */
import Ionicons from '@expo/vector-icons/Ionicons';
import * as AppleAuthentication from 'expo-apple-authentication';
import { Link, router } from 'expo-router';
import { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, View } from 'react-native';

import { brand } from '@brand';

import {
  isAppleSignInAvailable,
  isGoogleSignInAvailable,
  SignInCancelledError,
  useAuth,
} from '@/core/auth';
import { features } from '@/core/config';
import { Button, Card, Screen, showAlert, Text, TextField } from '@/core/ui';
import { useTheme } from '@/theme';

type Mode = 'signIn' | 'signUp';

export default function SignInScreen() {
  const { colors, spacing, radius, isDark } = useTheme();
  const auth = useAuth();
  const [mode, setMode] = useState<Mode>('signIn');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState<null | 'email' | 'apple' | 'google'>(null);
  const [error, setError] = useState<string>();
  const [appleAvailable, setAppleAvailable] = useState(false);

  useEffect(() => {
    isAppleSignInAvailable().then(setAppleAvailable);
  }, []);

  // Optional sign-in is shown as a sheet: close it once the user is signed in.
  // (When sign-in is required, the root layout moves to the app automatically.)
  useEffect(() => {
    if (auth.session && !auth.mustSignIn) {
      if (router.canGoBack()) router.back();
      else router.replace('/');
    }
  }, [auth.session, auth.mustSignIn]);

  async function run(kind: 'email' | 'apple' | 'google', action: () => Promise<void>) {
    setError(undefined);
    setBusy(kind);
    try {
      await action();
    } catch (e) {
      if (!(e instanceof SignInCancelledError)) {
        setError(e instanceof Error ? e.message : 'Something went wrong. Please try again.');
      }
    } finally {
      setBusy(null);
    }
  }

  function submitEmail() {
    if (!email.trim() || !password) {
      setError('Please enter your email and password.');
      return;
    }
    run('email', async () => {
      if (mode === 'signIn') {
        await auth.signInWithEmail(email, password);
      } else {
        const { needsConfirmation } = await auth.signUpWithEmail(email, password);
        if (needsConfirmation) {
          showAlert('Check your email', 'Tap the link we sent you to confirm your account, then sign in.');
          setMode('signIn');
        }
      }
    });
  }

  const showSocial = appleAvailable || isGoogleSignInAvailable;

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Screen edges={['top', 'bottom']}>
        {features.auth === 'optional' && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Close"
            onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
            hitSlop={12}
            style={styles.close}>
            <Ionicons name="close" size={28} color={colors.text} />
          </Pressable>
        )}

        <View style={{ gap: spacing.xs, marginTop: spacing.lg }}>
          <Text variant="title">{mode === 'signIn' ? 'Sign in' : 'Create account'}</Text>
          <Text color="textMuted">
            {mode === 'signIn' ? `Welcome back to ${brand.name}.` : `Join ${brand.name} to save your progress.`}
          </Text>
        </View>

        {!auth.isConfigured && (
          <Card>
            <Text variant="subheading">Sign-in isn&apos;t set up yet</Text>
            <Text color="textMuted">
              Add EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY to your .env file.
            </Text>
          </Card>
        )}

        {showSocial && (
          <View style={{ gap: spacing.sm }}>
            {appleAvailable && (
              <AppleAuthentication.AppleAuthenticationButton
                buttonType={
                  mode === 'signIn'
                    ? AppleAuthentication.AppleAuthenticationButtonType.SIGN_IN
                    : AppleAuthentication.AppleAuthenticationButtonType.SIGN_UP
                }
                buttonStyle={
                  isDark
                    ? AppleAuthentication.AppleAuthenticationButtonStyle.WHITE
                    : AppleAuthentication.AppleAuthenticationButtonStyle.BLACK
                }
                cornerRadius={radius.md}
                style={styles.appleButton}
                onPress={() => run('apple', auth.signInWithApple)}
              />
            )}
            {isGoogleSignInAvailable && (
              <Button
                title="Continue with Google"
                variant="secondary"
                icon={<Ionicons name="logo-google" size={18} color={colors.text} />}
                loading={busy === 'google'}
                disabled={!!busy}
                onPress={() => run('google', auth.signInWithGoogle)}
              />
            )}
            <View style={[styles.divider, { gap: spacing.sm }]}>
              <View style={[styles.line, { backgroundColor: colors.border }]} />
              <Text variant="caption" color="textMuted">
                or
              </Text>
              <View style={[styles.line, { backgroundColor: colors.border }]} />
            </View>
          </View>
        )}

        <TextField
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="you@example.com"
          autoCapitalize="none"
          autoComplete="email"
          keyboardType="email-address"
          textContentType="emailAddress"
        />
        <TextField
          label="Password"
          value={password}
          onChangeText={setPassword}
          placeholder={mode === 'signUp' ? 'At least 6 characters' : 'Your password'}
          secureTextEntry
          autoComplete={mode === 'signIn' ? 'current-password' : 'new-password'}
          textContentType={mode === 'signIn' ? 'password' : 'newPassword'}
          onSubmitEditing={submitEmail}
        />

        {error && <Text color="danger">{error}</Text>}

        <Button
          title={mode === 'signIn' ? 'Sign in' : 'Create account'}
          loading={busy === 'email'}
          disabled={!!busy}
          onPress={submitEmail}
        />

        {mode === 'signIn' && (
          <Link href="/forgot-password" style={styles.center}>
            <Text color="primary">Forgot password?</Text>
          </Link>
        )}

        <Pressable
          accessibilityRole="button"
          onPress={() => {
            setError(undefined);
            setMode(mode === 'signIn' ? 'signUp' : 'signIn');
          }}
          style={styles.center}>
          <Text color="textMuted">
            {mode === 'signIn' ? "Don't have an account? " : 'Already have an account? '}
            <Text color="primary">{mode === 'signIn' ? 'Create one' : 'Sign in'}</Text>
          </Text>
        </Pressable>
      </Screen>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  close: { alignSelf: 'flex-start' },
  appleButton: { height: 52, width: '100%' },
  divider: { flexDirection: 'row', alignItems: 'center' },
  line: { flex: 1, height: StyleSheet.hairlineWidth },
  center: { alignSelf: 'center', paddingVertical: 4 },
});
