import { Link, Stack } from 'expo-router';

import { Screen, Text } from '@/core/ui';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Not found' }} />
      <Screen scroll={false} style={{ alignItems: 'center', justifyContent: 'center' }}>
        <Text variant="heading">This screen doesn&apos;t exist.</Text>
        <Link href="/">
          <Text color="primary">Go to the home screen</Text>
        </Link>
      </Screen>
    </>
  );
}
