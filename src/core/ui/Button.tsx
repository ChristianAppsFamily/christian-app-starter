import { ActivityIndicator, Pressable, StyleSheet, View, type PressableProps } from 'react-native';

import { useTheme } from '@/theme';

import { Text } from './Text';

export type ButtonProps = Omit<PressableProps, 'children' | 'style'> & {
  title: string;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  loading?: boolean;
  /** Optional element shown before the title (e.g. an icon). */
  icon?: React.ReactNode;
};

/** Themed button. */
export function Button({ title, variant = 'primary', loading, disabled, icon, ...rest }: ButtonProps) {
  const { colors, radius, spacing } = useTheme();

  const backgrounds = {
    primary: colors.primary,
    secondary: colors.surface,
    ghost: 'transparent',
    danger: colors.danger,
  } as const;
  const foregrounds = {
    primary: colors.onPrimary,
    secondary: colors.text,
    ghost: colors.primary,
    danger: '#FFFFFF',
  } as const;

  const isDisabled = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!isDisabled, busy: !!loading }}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor: backgrounds[variant],
          borderRadius: radius.md,
          paddingHorizontal: spacing.lg,
          borderColor: variant === 'secondary' ? colors.border : 'transparent',
          opacity: isDisabled ? 0.5 : pressed ? 0.8 : 1,
        },
      ]}
      {...rest}>
      {loading ? (
        <ActivityIndicator color={foregrounds[variant]} />
      ) : (
        <View style={[styles.row, { gap: spacing.sm }]}>
          {icon}
          <Text variant="button" style={{ color: foregrounds[variant] }}>
            {title}
          </Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: StyleSheet.hairlineWidth,
  },
  row: { flexDirection: 'row', alignItems: 'center' },
});
