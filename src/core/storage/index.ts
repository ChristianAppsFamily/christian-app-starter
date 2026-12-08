/**
 * Small persistent key/value store (AsyncStorage) with JSON support.
 * All keys are namespaced with the app slug so nothing collides.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';

import { brand } from '@brand';

const prefix = `@${brand.slug}:`;

export const storage = {
  async get<T>(key: string, fallback: T): Promise<T> {
    try {
      const raw = await AsyncStorage.getItem(prefix + key);
      return raw == null ? fallback : (JSON.parse(raw) as T);
    } catch {
      return fallback;
    }
  },
  async set<T>(key: string, value: T): Promise<void> {
    await AsyncStorage.setItem(prefix + key, JSON.stringify(value));
  },
  async remove(key: string): Promise<void> {
    await AsyncStorage.removeItem(prefix + key);
  },
};

/** The raw AsyncStorage instance (used by the Supabase client for sessions). */
export { AsyncStorage };
