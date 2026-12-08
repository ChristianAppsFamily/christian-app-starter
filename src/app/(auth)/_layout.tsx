import { Stack } from 'expo-router';

export const unstable_settings = { anchor: 'sign-in' };

/** Sign-in flow (sign in / create account, forgot password). */
export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="sign-in" />
      <Stack.Screen name="forgot-password" />
    </Stack>
  );
}
