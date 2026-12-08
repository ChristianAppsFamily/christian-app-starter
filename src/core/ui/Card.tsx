import { View, type ViewProps } from 'react-native';

import { useTheme } from '@/theme';

/** A rounded surface for grouping content. */
export function Card({ style, ...rest }: ViewProps) {
  const { colors, radius, spacing } = useTheme();
  return (
    <View
      style={[
        { backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.md, gap: spacing.sm },
        style,
      ]}
      {...rest}
    />
  );
}
