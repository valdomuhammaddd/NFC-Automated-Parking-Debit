/**
 * Claymorphic elevated button
 */

import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  StyleProp,
} from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { useHaptics } from '../../hooks/useHaptics';

interface ClayButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'accent' | 'outline';
  loading?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

export const ClayButton: React.FC<ClayButtonProps> = ({
  label,
  onPress,
  variant = 'accent',
  loading = false,
  disabled = false,
  style,
  textStyle,
}) => {
  const { tokens } = useTheme();
  const { triggerImpact } = useHaptics();
  const { colors, shadows, radius, typography } = tokens;

  const bg =
    variant === 'primary'
      ? colors.primaryContainer
      : variant === 'accent'
        ? colors.accentOrange
        : colors.card;

  const borderBottom =
    variant === 'accent' ? colors.accentOrangeDark : colors.primaryDark;

  const handlePress = () => {
    void triggerImpact();
    onPress();
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      disabled={disabled || loading}
      activeOpacity={0.85}
      style={[
        styles.base,
        shadows.clayButton,
        {
          backgroundColor: bg,
          borderRadius: radius.lg,
          borderBottomColor: variant === 'outline' ? colors.outlineVariant : borderBottom,
          borderWidth: variant === 'outline' ? 1 : 0,
          borderColor: variant === 'outline' ? colors.outlineVariant : undefined,
          opacity: disabled ? 0.6 : 1,
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={colors.white} />
      ) : (
        <Text
          style={[
            styles.label,
            {
              color: variant === 'outline' ? colors.onSurface : colors.white,
              fontSize: typography.body.fontSize,
              fontWeight: '700',
            },
            textStyle,
          ]}
        >
          {label}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    borderBottomWidth: 4,
  },
  label: {
    letterSpacing: 0.3,
  },
});
