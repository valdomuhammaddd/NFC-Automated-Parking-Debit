/**
 * MARKIR - Loading Overlay Component
 * Professional loading indicator for async operations
 * @author Valdo Muhammad - Lead Developer & UI/UX Designer
 */

import React from 'react';
import { 
  View, 
  ActivityIndicator, 
  Text, 
  StyleSheet, 
  Modal,
  StatusBar 
} from 'react-native';
import { useTheme } from '../theme/ThemeContext';

interface LoadingOverlayProps {
  visible: boolean;
  message?: string;
}

export const LoadingOverlay: React.FC<LoadingOverlayProps> = ({ 
  visible, 
  message = 'Loading...' 
}) => {
  const { tokens } = useTheme();
  const { colors, shadows } = tokens;

  return (
    <Modal
      transparent
      animationType="fade"
      visible={visible}
      statusBarTranslucent
    >
      <StatusBar backgroundColor="rgba(0, 0, 0, 0.5)" />
      <View style={styles.overlay}>
        <View style={[styles.container, shadows.card, { backgroundColor: colors.card }]}>
          <ActivityIndicator size="large" color={colors.primaryContainer} />
          <Text style={[styles.message, { color: colors.onSurface }]}>{message}</Text>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    minWidth: 160,
  },
  message: {
    marginTop: 16,
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default LoadingOverlay;
