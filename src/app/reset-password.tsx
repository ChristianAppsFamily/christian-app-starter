import { router } from 'expo-router';
import { useState } from 'react';

import { useAuth } from '@/core/auth';
import { Button, Screen, showAlert, Text, TextField } from '@/core/ui';

/**
 * Opened by the link in the password reset email. AuthProvider signs the user
 * in from the link; this screen lets them choose a new password.
 */
export default function ResetPasswordScreen() {
  const { session, updatePassword } = useAuth();
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();

  async function submit() {
    if (password.length < 6) return setError('Use at least 6 characters.');
    setError(undefined);
    setBusy(true);
    try {
      await updatePassword(password);
      showAlert('Password updated', 'Your new password is saved.');
      router.replace('/');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <Screen edges={['top', 'bottom']}>
      <Text variant="title">Choose a new password</Text>
      {session ? (
        <>
          <TextField
            label="New password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoComplete="new-password"
            textContentType="newPassword"
            onSubmitEditing={submit}
          />
          {error && <Text color="danger">{error}</Text>}
          <Button title="Save password" loading={busy} onPress={submit} />
        </>
      ) : (
        <>
          <Text color="textMuted">
            This reset link is invalid or has expired. Request a new one from the sign-in screen.
          </Text>
          <Button title="Go back" onPress={() => router.replace('/')} />
        </>
      )}
    </Screen>
  );
}
