import { brand } from '@brand';

/**
 * Full color palettes for light and dark mode, built from app.brand.ts.
 * To change colors for an app, edit `colors` in app.brand.ts, not this file.
 */
function buildPalette(mode: 'light' | 'dark') {
  const base = brand.colors[mode];
  return {
    primary: brand.colors.primary,
    onPrimary: brand.colors.onPrimary,
    accent: brand.colors.accent,
    background: base.background,
    surface: base.surface,
    text: base.text,
    textMuted: base.textMuted,
    border: base.border,
    danger: mode === 'dark' ? '#FF6B6B' : '#D63939',
    success: mode === 'dark' ? '#4ADE80' : '#1F9D55',
  };
}

export const palettes = {
  light: buildPalette('light'),
  dark: buildPalette('dark'),
} as const;

export type ThemeColors = ReturnType<typeof buildPalette>;
export type ThemeColorName = keyof ThemeColors;
