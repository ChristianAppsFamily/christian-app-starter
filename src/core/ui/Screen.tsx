import { ScrollView, StyleSheet, View, type ViewProps } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { maxContentWidth, useTheme } from '@/theme';

export type ScreenProps = ViewProps & {
  /** Wrap content in a ScrollView. Default: true. */
  scroll?: boolean;
  /** Safe-area edges to pad. Default: top only (tabs handle the bottom). */
  edges?: Edge[];
  /** Add standard horizontal padding. Default: true. */
  padded?: boolean;
};

/** Standard screen wrapper: themed background, safe area, optional scroll. */
export function Screen({
  scroll = true,
  edges = ['top'],
  padded = true,
  style,
  children,
  ...rest
}: ScreenProps) {
  const { colors, spacing } = useTheme();
  const contentStyle = [
    styles.content,
    padded && { paddingHorizontal: spacing.md },
    { paddingVertical: spacing.md, gap: spacing.md },
    style,
  ];

  return (
    <SafeAreaView edges={edges} style={[styles.flex, { backgroundColor: colors.background }]}>
      {scroll ? (
        <ScrollView
          contentContainerStyle={contentStyle}
          keyboardShouldPersistTaps="handled"
          {...rest}>
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.flex, contentStyle]} {...rest}>
          {children}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { width: '100%', maxWidth: maxContentWidth, alignSelf: 'center' },
});
