/**
 * 3D tactile tab icon tile — theme-aware
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';

interface Neo3DTabIconProps {
  name: keyof typeof Ionicons.glyphMap;
  focused: boolean;
  vibrant?: boolean;
}

export const Neo3DTabIcon: React.FC<Neo3DTabIconProps> = ({ name, focused, vibrant = false }) => {
  const { tokens } = useTheme();
  const { colors, shadows } = tokens;
  const active = focused || vibrant;

  return (
    <View
      style={[
        styles.tile,
        active ? shadows.tile : { elevation: 2 },
        {
          backgroundColor: active ? colors.surfaceContainerLow : colors.surface,
          borderColor: active ? colors.primaryLight : colors.outlineVariant,
        },
      ]}
    >
      <Ionicons
        name={name}
        size={22}
        color={active ? colors.primaryContainer : colors.muted}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  tile: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
});
