/**
 * Onboarding: shown once on first launch (turn off with
 * `features.onboarding` in app.brand.ts). Edit the `slides` array to change
 * the content. Finishing or skipping marks onboarding complete and the root
 * layout moves to the main tabs automatically.
 */
import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { useOnboarding } from '@/core/onboarding';
import { Button, Screen, Text, type IconName } from '@/core/ui';
import { useTheme } from '@/theme';

const slides: { icon: IconName; title: string; body: string }[] = [
  {
    icon: 'sunny-outline',
    title: 'Welcome',
    body: 'Placeholder slide one. Say what the app is and who it is for.',
  },
  {
    icon: 'book-outline',
    title: 'What you can do',
    body: 'Placeholder slide two. Show the main feature or benefit.',
  },
  {
    icon: 'heart-outline',
    title: "You're all set",
    body: 'Placeholder slide three. A friendly call to action.',
  },
];

export default function OnboardingScreen() {
  const { colors, spacing, radius } = useTheme();
  const { completeOnboarding } = useOnboarding();
  const [index, setIndex] = useState(0);

  const slide = slides[index];
  const isLast = index === slides.length - 1;

  return (
    <Screen scroll={false} edges={['top', 'bottom']}>
      <View style={styles.topBar}>
        {!isLast && (
          <Pressable accessibilityRole="button" onPress={completeOnboarding} hitSlop={12}>
            <Text color="textMuted">Skip</Text>
          </Pressable>
        )}
      </View>

      <View style={[styles.body, { gap: spacing.lg }]}>
        <View
          style={[
            styles.illustration,
            { backgroundColor: colors.surface, borderRadius: radius.pill },
          ]}>
          <Ionicons name={slide.icon} size={72} color={colors.primary} />
        </View>
        <Text variant="title" align="center">
          {slide.title}
        </Text>
        <Text color="textMuted" align="center">
          {slide.body}
        </Text>
      </View>

      <View style={[styles.dots, { gap: spacing.sm }]}>
        {slides.map((s, i) => (
          <View
            key={s.title}
            style={[
              styles.dot,
              { backgroundColor: i === index ? colors.primary : colors.border },
              i === index && styles.dotActive,
            ]}
          />
        ))}
      </View>

      <Button
        title={isLast ? 'Get started' : 'Next'}
        onPress={() => (isLast ? completeOnboarding() : setIndex(index + 1))}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  topBar: { height: 24, alignItems: 'flex-end' },
  body: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  illustration: { width: 160, height: 160, alignItems: 'center', justifyContent: 'center' },
  dots: { flexDirection: 'row', justifyContent: 'center' },
  dot: { width: 8, height: 8, borderRadius: 4 },
  dotActive: { width: 24 },
});
