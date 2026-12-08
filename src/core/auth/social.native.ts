/**
 * Native Apple and Google sign-in. Each returns an ID token that is then
 * exchanged for a Supabase session in AuthProvider.
 */
import { GoogleSignin, isSuccessResponse } from '@react-native-google-signin/google-signin';
import * as AppleAuthentication from 'expo-apple-authentication';
import { Platform } from 'react-native';

import { env, features } from '@/core/config';

export class SignInCancelledError extends Error {
  constructor() {
    super('Sign-in was cancelled.');
  }
}

let googleConfigured = false;

export const isGoogleSignInAvailable =
  features.googleSignIn &&
  !!env.googleWebClientId &&
  (Platform.OS !== 'ios' || !!env.googleIosClientId);

export async function isAppleSignInAvailable(): Promise<boolean> {
  if (!features.appleSignIn || Platform.OS !== 'ios') return false;
  return AppleAuthentication.isAvailableAsync();
}

export async function getAppleCredential(): Promise<{ idToken: string; fullName?: string }> {
  try {
    const credential = await AppleAuthentication.signInAsync({
      requestedScopes: [
        AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
        AppleAuthentication.AppleAuthenticationScope.EMAIL,
      ],
    });
    if (!credential.identityToken) throw new Error('Apple did not return an identity token.');
    // Apple only sends the name the very first time a user signs in.
    const fullName = credential.fullName
      ? AppleAuthentication.formatFullName(credential.fullName).trim() || undefined
      : undefined;
    return { idToken: credential.identityToken, fullName };
  } catch (e: unknown) {
    if ((e as { code?: string })?.code === 'ERR_REQUEST_CANCELED') throw new SignInCancelledError();
    throw e;
  }
}

export async function getGoogleIdToken(): Promise<string> {
  if (!googleConfigured) {
    GoogleSignin.configure({
      webClientId: env.googleWebClientId,
      iosClientId: env.googleIosClientId || undefined,
    });
    googleConfigured = true;
  }
  await GoogleSignin.hasPlayServices();
  const response = await GoogleSignin.signIn();
  if (!isSuccessResponse(response)) throw new SignInCancelledError();
  if (!response.data.idToken) throw new Error('Google did not return an ID token.');
  return response.data.idToken;
}

export async function signOutOfGoogle(): Promise<void> {
  if (!googleConfigured) return;
  await GoogleSignin.signOut().catch(() => undefined);
}
