/**
 * Themed stack screen header with optional Guard Cone mascot
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { MascotConeFAB } from '../neo3d/MascotConeFAB';

interface ScreenHeaderProps {
  title: string;
  onBack?: () => void;
  right?: React.ReactNode;
  showMascot?: boolean;
}

export const ScreenHeader: React.FC<ScreenHeaderProps> = ({
  title,
  onBack,
  right,
  showMascot = false,
}) => {
  const { tokens, isDark } = useTheme();

  return (
    <>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor={tokens.colors.surface} />
      <View
        style={[
          styles.header,
          { backgroundColor: tokens.colors.surface, borderBottomColor: tokens.colors.outlineVariant },
        ]}
      >
        {onBack ? (
          <TouchableOpacity onPress={onBack} style={styles.side}>
            <Ionicons name="arrow-back" size={24} color={tokens.colors.onSurface} />
          </TouchableOpacity>
        ) : (
          <View style={styles.side} />
        )}
        <Text style={[styles.title, { color: tokens.colors.onSurface }]} numberOfLines={1}>
          {title}
        </Text>
        {right || showMascot ? (
          <View style={[styles.side, styles.rightSlot]}>
            {right}
            {showMascot ? <MascotConeFAB size={36} /> : null}
          </View>
        ) : (
          <View style={styles.side} />
        )}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  side: { width: 40, alignItems: 'center', justifyContent: 'center' },
  rightSlot: { width: 'auto', flexDirection: 'row', gap: 4 },
  title: { flex: 1, fontSize: 18, fontWeight: '700', textAlign: 'center' },
});
