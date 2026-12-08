/**
 * Web fallback: native Apple/Google sign-in is only available on iOS/Android.
 * (Web is just a quick preview target for this template.)
 */
export class SignInCancelledError extends Error {
  constructor() {
    super('Sign-in was cancelled.');
  }
}

export const isGoogleSignInAvailable = false;

export async function isAppleSignInAvailable(): Promise<boolean> {
  return false;
}

export async function getAppleCredential(): Promise<{ idToken: string; fullName?: string }> {
  throw new Error('Sign in with Apple is not available on this platform.');
}

export async function getGoogleIdToken(): Promise<string> {
  throw new Error('Google sign-in is not available on this platform.');
}

export async function signOutOfGoogle(): Promise<void> {}
