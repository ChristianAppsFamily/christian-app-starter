import { Card, Screen, Text } from '@/core/ui';

/** Placeholder feature tab. Rename this file and the tab in (tabs)/_layout.tsx. */
export default function FeatureScreen() {
  return (
    <Screen>
      <Text variant="title">Feature</Text>
      <Card>
        <Text variant="subheading">Your feature goes here</Text>
        <Text color="textMuted">
          Placeholder tab (src/app/(tabs)/feature.tsx). Rename it and change its icon in
          src/app/(tabs)/_layout.tsx.
        </Text>
      </Card>
    </Screen>
  );
}
