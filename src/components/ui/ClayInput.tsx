/**
 * Claymorphic inset text input
 */

import React from 'react';
import { View, TextInput, StyleSheet, TextInputProps } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';

interface ClayInputProps extends TextInputProps {
  icon?: keyof typeof Ionicons.glyphMap;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  onRightIconPress?: () => void;
}

export const ClayInput: React.FC<ClayInputProps> = ({
  icon,
  rightIcon,
  onRightIconPress,
  style,
  ...props
}) => {
  const { tokens } = useTheme();
  const { colors, shadows, radius } = tokens;

  return (
    <View
      style={[
        styles.wrapper,
        shadows.inputInset,
        {
          backgroundColor: colors.input,
          borderRadius: radius.lg,
          borderColor: colors.inputBorder,
        },
      ]}
    >
      {icon && (
        <Ionicons name={icon} size={20} color={colors.onSurfaceVariant} style={styles.leftIcon} />
      )}
      <TextInput
        {...props}
        style={[
          styles.input,
          { color: colors.onSurface, fontSize: tokens.typography.body.fontSize },
          style,
        ]}
        placeholderTextColor={colors.muted}
      />
      {rightIcon && (
        <Ionicons
          name={rightIcon}
          size={20}
          color={colors.onSurfaceVariant}
          onPress={onRightIconPress}
          style={styles.rightIcon}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 56,
    paddingHorizontal: 16,
    borderWidth: 1,
    marginBottom: 16,
  },
  leftIcon: { marginRight: 12 },
  rightIcon: { padding: 4 },
  input: { flex: 1 },
});
