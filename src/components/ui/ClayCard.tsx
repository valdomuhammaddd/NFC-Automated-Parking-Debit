/**
 * Claymorphic card container
 */

import React from 'react';
import { View, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';

interface ClayCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  elevated?: boolean;
}

export const ClayCard: React.FC<ClayCardProps> = ({ children, style, elevated = true }) => {
  const { tokens } = useTheme();
  const { colors, shadows, radius } = tokens;

  return (
    <View
      style={[
        styles.card,
        elevated ? shadows.card : shadows.tile,
        {
          backgroundColor: colors.card,
          borderRadius: radius.xl,
          borderColor: colors.outlineVariant,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    overflow: 'hidden',
  },
});
