/**
 * MARKIR - Theme-aware shimmer skeleton loader (Reanimated v3)
 */

import React, { useEffect } from 'react';
import { View, StyleSheet, ViewStyle, StyleProp, DimensionValue } from 'react-native';
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../theme/ThemeContext';

const SHIMMER_BAND_WIDTH = 140;

interface MarkirSkeletonProps {
  width?: DimensionValue;
  height?: number;
  borderRadius?: number;
  style?: StyleProp<ViewStyle>;
}

export function MarkirSkeleton({
  width = '100%',
  height = 80,
  borderRadius,
  style,
}: MarkirSkeletonProps) {
  const { tokens, isDark } = useTheme();
  const { colors, radius } = tokens;
  const progress = useSharedValue(0);
  const containerWidth = useSharedValue(0);

  useEffect(() => {
    progress.value = withRepeat(
      withTiming(1, { duration: 1300, easing: Easing.linear }),
      -1,
      false
    );
  }, [progress]);

  const shimmerStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateX: interpolate(
          progress.value,
          [0, 1],
          [-SHIMMER_BAND_WIDTH, containerWidth.value + SHIMMER_BAND_WIDTH]
        ),
      },
    ],
  }));

  const resolvedRadius = borderRadius ?? radius.xl;
  const baseColor = isDark ? colors.surfaceContainer : colors.surfaceContainerLow;
  const shimmerColors = isDark
    ? (['transparent', 'rgba(255,255,255,0.07)', 'transparent'] as const)
    : (['transparent', 'rgba(255,255,255,0.72)', 'transparent'] as const);

  return (
    <View
      style={[
        styles.base,
        {
          width,
          height,
          borderRadius: resolvedRadius,
          backgroundColor: baseColor,
          borderColor: colors.outlineVariant,
        },
        style,
      ]}
      onLayout={(event) => {
        containerWidth.value = event.nativeEvent.layout.width;
      }}
    >
      <Animated.View style={[styles.shimmerBand, { width: SHIMMER_BAND_WIDTH }, shimmerStyle]}>
        <LinearGradient
          colors={[...shimmerColors]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>
    </View>
  );
}

/** Wallet card placeholder matching UserHomeScreen layout */
export function MarkirSkeletonWalletCard() {
  const { tokens } = useTheme();
  const { spacing } = tokens;

  return (
    <View style={{ marginTop: 20, marginBottom: 28 }}>
      <MarkirSkeleton height={168} borderRadius={24} />
      <View style={{ marginTop: spacing.md, flexDirection: 'row', gap: 12 }}>
        <MarkirSkeleton width={120} height={44} borderRadius={16} />
      </View>
    </View>
  );
}

/** 4-column feature grid placeholder (2 rows) */
export function MarkirSkeletonFeatureGrid() {
  return (
    <View style={styles.featureGrid}>
      {Array.from({ length: 8 }).map((_, index) => (
        <View key={index} style={styles.featureCell}>
          <MarkirSkeleton width={68} height={68} borderRadius={20} />
          <MarkirSkeleton width={52} height={10} borderRadius={6} style={{ marginTop: 10 }} />
        </View>
      ))}
    </View>
  );
}

/** History transaction row placeholders */
export function MarkirSkeletonHistoryList({ count = 5 }: { count?: number }) {
  return (
    <View style={styles.historyList}>
      {Array.from({ length: count }).map((_, index) => (
        <MarkirSkeleton key={index} height={148} borderRadius={16} style={{ marginBottom: 12 }} />
      ))}
    </View>
  );
}

/** Admin dashboard 2×2 stat card placeholders */
export function MarkirSkeletonStatGrid() {
  const { tokens } = useTheme();
  const { spacing } = tokens;

  return (
    <View style={styles.statGrid}>
      <View style={[styles.statRow, { marginBottom: spacing.md }]}>
        <MarkirSkeleton height={120} borderRadius={tokens.radius.xl} style={{ flex: 1, marginHorizontal: spacing.xs }} />
        <MarkirSkeleton height={120} borderRadius={tokens.radius.xl} style={{ flex: 1, marginHorizontal: spacing.xs }} />
      </View>
      <View style={styles.statRow}>
        <MarkirSkeleton height={120} borderRadius={tokens.radius.xl} style={{ flex: 1, marginHorizontal: spacing.xs }} />
        <MarkirSkeleton height={120} borderRadius={tokens.radius.xl} style={{ flex: 1, marginHorizontal: spacing.xs }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    overflow: 'hidden',
    borderWidth: 1,
  },
  shimmerBand: {
    ...StyleSheet.absoluteFillObject,
    height: '100%',
  },
  featureGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
  },
  featureCell: {
    width: '25%',
    alignItems: 'center',
    paddingHorizontal: 6,
    marginBottom: 22,
  },
  historyList: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  statGrid: {
    marginTop: 8,
  },
  statRow: {
    flexDirection: 'row',
  },
});
