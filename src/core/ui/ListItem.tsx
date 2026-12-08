import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps, ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { useTheme, type ThemeColorName } from '@/theme';

import { Text } from './Text';

export type IconName = ComponentProps<typeof Ionicons>['name'];

export type ListItemProps = {
  title: string;
  subtitle?: string;
  icon?: IconName;
  /** Text or element on the right side. */
  value?: ReactNode;
  onPress?: () => void;
  /** Show a chevron (defaults to true when `onPress` is set). */
  chevron?: boolean;
  color?: ThemeColorName;
  disabled?: boolean;
};

/** A tappable row, used in Settings-style lists. Put several inside <ListSection>. */
export function ListItem({
  title,
  subtitle,
  icon,
  value,
  onPress,
  chevron = !!onPress,
  color = 'text',
  disabled,
}: ListItemProps) {
  const { colors, spacing } = useTheme();

  return (
    <Pressable
      accessibilityRole={onPress ? 'button' : undefined}
      onPress={onPress}
      disabled={disabled || !onPress}
      style={({ pressed }) => [
        styles.row,
        { paddingHorizontal: spacing.md, gap: spacing.md, opacity: disabled ? 0.5 : pressed ? 0.6 : 1 },
      ]}>
      {icon && <Ionicons name={icon} size={22} color={color === 'text' ? colors.primary : colors[color]} />}
      <View style={styles.texts}>
        <Text color={color}>{title}</Text>
        {subtitle && (
          <Text variant="caption" color="textMuted">
            {subtitle}
          </Text>
        )}
      </View>
      {typeof value === 'string' ? <Text color="textMuted">{value}</Text> : value}
      {chevron && <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />}
    </Pressable>
  );
}

/** Groups ListItems in a rounded card with an optional header. */
export function ListSection({ title, children }: { title?: string; children: ReactNode }) {
  const { colors, radius, spacing } = useTheme();
  return (
    <View style={{ gap: spacing.xs }}>
      {title && (
        <Text variant="caption" color="textMuted" style={{ paddingHorizontal: spacing.md, textTransform: 'uppercase' }}>
          {title}
        </Text>
      )}
      <View style={{ backgroundColor: colors.surface, borderRadius: radius.lg, overflow: 'hidden' }}>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: 52, flexDirection: 'row', alignItems: 'center' },
  texts: { flex: 1, paddingVertical: 10 },
});
