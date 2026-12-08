import { brand } from '@brand';

import { Card, Screen, Text } from '@/core/ui';

/** Home tab. Replace this with the app's main screen. */
export default function HomeScreen() {
  return (
    <Screen>
      <Text variant="caption" color="textMuted">
        Welcome to
      </Text>
      <Text variant="title">{brand.name}</Text>

      <Card>
        <Text variant="subheading">Start building here</Text>
        <Text color="textMuted">
          This is the Home tab (src/app/(tabs)/index.tsx). Replace it with your app&apos;s main
          screen.
        </Text>
      </Card>
    </Screen>
  );
}
