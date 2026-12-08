import Ionicons from '@expo/vector-icons/Ionicons';
import * as Application from 'expo-application';

import { useOnboarding } from '@/core/onboarding';
import { useAppearance, type AppearancePreference } from '@/core/settings';
import { ListItem, ListSection, Screen, Text } from '@/core/ui';
import { useTheme } from '@/theme';

const appearanceOptions: { value: AppearancePreference; label: string }[] = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

/**
 * Settings tab. Stage 1: appearance and app version.
 * Account, subscription, legal links, support and rating are added in later stages.
 */
export default function SettingsScreen() {
  const { preference, setPreference } = useAppearance();
  const { resetOnboarding } = useOnboarding();
  const { colors } = useTheme();

  const version = `${Application.nativeApplicationVersion ?? '1.0.0'} (${Application.nativeBuildVersion ?? '1'})`;

  return (
    <Screen>
      <Text variant="title">Settings</Text>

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
