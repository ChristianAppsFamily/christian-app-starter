import { brand } from '@brand';

/**
 * Font families and text styles. Custom fonts are set in app.brand.ts
 * (`fonts.files`, `fonts.regular`, `fonts.bold`); `undefined` = system font.
 */
export const fonts = {
  regular: brand.fonts.regular,
  bold: brand.fonts.bold ?? brand.fonts.regular,
} as const;

export const typography = {
  title: { fontSize: 32, lineHeight: 38, fontWeight: '700', fontFamily: fonts.bold },
  heading: { fontSize: 22, lineHeight: 28, fontWeight: '700', fontFamily: fonts.bold },
  subheading: { fontSize: 17, lineHeight: 24, fontWeight: '600', fontFamily: fonts.bold },
  body: { fontSize: 16, lineHeight: 24, fontWeight: '400', fontFamily: fonts.regular },
  caption: { fontSize: 13, lineHeight: 18, fontWeight: '400', fontFamily: fonts.regular },
  button: { fontSize: 16, lineHeight: 20, fontWeight: '600', fontFamily: fonts.bold },
} as const;

export type TypographyVariant = keyof typeof typography;
