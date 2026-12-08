import { router } from 'expo-router';
import { useState } from 'react';

import { useAuth } from '@/core/auth';
import { Button, Screen, Text, TextField } from '@/core/ui';

/** Sends a password reset email. The link opens the app at /reset-password. */
export default function ForgotPasswordScreen() {
  const { sendPasswordReset } = useAuth();
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string>();

  async function submit() {
    if (!email.trim()) return setError('Please enter your email.');
    setError(undefined);
    setBusy(true);
    try {
      await sendPasswordReset(email);
      setSent(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <Screen edges={['top', 'bottom']}>
      <Text variant="title">Reset password</Text>
      {sent ? (
        <>
          <Text color="textMuted">
            If an account exists for {email.trim()}, we&apos;ve sent a link to reset your password.
            Open it on this device.
          </Text>
          <Button title="Back to sign in" onPress={() => router.back()} />
        </>
      ) : (
        <>
          <Text color="textMuted">Enter your email and we&apos;ll send you a reset link.</Text>
          <TextField
            label="Email"
            value={email}
            onChangeText={setEmail}
            placeholder="you@example.com"
            autoCapitalize="none"
            autoComplete="email"
            keyboardType="email-address"
            onSubmitEditing={submit}
          />
          {error && <Text color="danger">{error}</Text>}
          <Button title="Send reset link" loading={busy} onPress={submit} />
          <Button title="Cancel" variant="ghost" onPress={() => router.back()} />
        </>
      )}
    </Screen>
  );
}
