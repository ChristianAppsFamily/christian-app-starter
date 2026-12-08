import { Text as RNText, type TextProps as RNTextProps } from 'react-native';

import { useTheme, type ThemeColorName, type TypographyVariant } from '@/theme';

export type TextProps = RNTextProps & {
  /** Text style from the theme. Default: 'body'. */
  variant?: TypographyVariant;
  /** Theme color name. Default: 'text'. */
  color?: ThemeColorName;
  align?: 'left' | 'center' | 'right';
};

/** Themed text. Use instead of React Native's <Text>. */
export function Text({ variant = 'body', color = 'text', align, style, ...rest }: TextProps) {
  const { colors, typography } = useTheme();
  return (
    <RNText
      style={[typography[variant], { color: colors[color], textAlign: align }, style]}
      {...rest}
    />
  );
}
