import Ionicons from '@expo/vector-icons/Ionicons';
import * as Application from 'expo-application';
import { router } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator } from 'react-native';

import { useAuth } from '@/core/auth';
import { features } from '@/core/config';
import { useOnboarding } from '@/core/onboarding';
import { useAppearance, type AppearancePreference } from '@/core/settings';
import { confirm, ListItem, ListSection, Screen, showAlert, Text } from '@/core/ui';
import { useTheme } from '@/theme';

const appearanceOptions: { value: AppearancePreference; label: string }[] = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

/**
 * Settings tab: account, appearance and app version.
 * Subscription, legal links, support and rating are added in later stages.
 */
export default function SettingsScreen() {
  const { preference, setPreference } = useAppearance();
  const { resetOnboarding } = useOnboarding();
  const { colors } = useTheme();
  const auth = useAuth();
  const [deleting, setDeleting] = useState(false);

  const version = `${Application.nativeApplicationVersion ?? '1.0.0'} (${Application.nativeBuildVersion ?? '1'})`;

  async function handleSignOut() {
    const ok = await confirm({ title: 'Sign out?', confirmText: 'Sign out' });
    if (ok) await auth.signOut();
  }

  async function handleDeleteAccount() {
    const ok = await confirm({
      title: 'Delete your account?',
      message:
        'This permanently deletes your account and all its data. This cannot be undone. ' +
        'Subscriptions are managed by Apple/Google: cancel them separately in your store settings.',
      confirmText: 'Delete account',
      destructive: true,
    });
    if (!ok) return;
    setDeleting(true);
    try {
      await auth.deleteAccount();
      showAlert('Account deleted', 'Your account and data have been permanently deleted.');
    } catch (e) {
      showAlert('Could not delete account', e instanceof Error ? e.message : undefined);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <Screen>
      <Text variant="title">Settings</Text>

      {features.auth !== 'off' && (
        <ListSection title="Account">
          {auth.user ? (
            <>
              <ListItem
                title={auth.user.email ?? 'Signed in'}
                subtitle="Signed in"
                icon="person-circle-outline"
              />
              <ListItem title="Sign out" icon="log-out-outline" onPress={handleSignOut} chevron={false} />
              <ListItem
                title="Delete account"
                icon="trash-outline"
                color="danger"
                onPress={handleDeleteAccount}
                disabled={deleting}
                chevron={false}
                value={deleting ? <ActivityIndicator color={colors.danger} /> : undefined}
              />
            </>
          ) : (
            <ListItem
              title="Sign in or create account"
              icon="person-circle-outline"
              onPress={() => router.push('/sign-in')}
            />
          )}
        </ListSection>
      )}

      <ListSection title="Appearance">
        {appearanceOptions.map((option) => (
          <ListItem
            key={option.value}
            title={option.label}
            onPress={() => setPreference(option.value)}
            chevron={false}
            value={
              preference === option.value ? (
                <Ionicons name="checkmark" size={20} color={colors.primary} />
              ) : undefined
            }
          />
        ))}
      </ListSection>

      {__DEV__ && (
        <ListSection title="Developer">
          <ListItem title="Show onboarding again" icon="refresh" onPress={resetOnboarding} />
        </ListSection>
      )}

      <ListSection title="About">
        <ListItem title="Version" icon="information-circle-outline" value={version} />
      </ListSection>
    </Screen>
  );
}
