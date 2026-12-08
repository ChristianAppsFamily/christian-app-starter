/**
 * Theme entry point. Import from '@/theme' everywhere:
 *
 *   const { colors, spacing } = useTheme();
 */
import { DarkTheme, DefaultTheme, type Theme } from 'expo-router';
import { useColorScheme } from 'react-native';

import { palettes, type ThemeColors } from './colors';
import { fonts, typography } from './fonts';
import { maxContentWidth, radius, spacing } from './spacing';

export { palettes, fonts, typography, spacing, radius, maxContentWidth };
export type { ThemeColorName, ThemeColors } from './colors';
export type { TypographyVariant } from './fonts';

export type AppTheme = {
  mode: 'light' | 'dark';
  isDark: boolean;
  colors: ThemeColors;
  fonts: typeof fonts;
  typography: typeof typography;
  spacing: typeof spacing;
  radius: typeof radius;
};

const themes: Record<'light' | 'dark', AppTheme> = {
  light: { mode: 'light', isDark: false, colors: palettes.light, fonts, typography, spacing, radius },
  dark: { mode: 'dark', isDark: true, colors: palettes.dark, fonts, typography, spacing, radius },
};

/** The current theme. Follows the system setting or the user's choice in Settings. */
export function useTheme(): AppTheme {
  const scheme = useColorScheme();
  return themes[scheme === 'dark' ? 'dark' : 'light'];
}

/** Theme object for React Navigation (headers, tab bar, screen backgrounds). */
export function useNavigationTheme(): Theme {
  const { colors, isDark } = useTheme();
  const base = isDark ? DarkTheme : DefaultTheme;
  return {
    ...base,
    colors: {
      ...base.colors,
      primary: colors.primary,
      background: colors.background,
      card: colors.background,
      text: colors.text,
      border: colors.border,
      notification: colors.accent,
    },
  };
}
