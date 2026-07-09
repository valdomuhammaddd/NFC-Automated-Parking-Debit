/**
 * MARKIR - Lightweight haptic feedback hook
 */

import { useCallback } from 'react';
import { Platform } from 'react-native';
import * as Haptics from 'expo-haptics';

export function useHaptics() {
  const triggerSuccess = useCallback(async () => {
    if (Platform.OS === 'web') {
      return;
    }
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  }, []);

  const triggerError = useCallback(async () => {
    if (Platform.OS === 'web') {
      return;
    }
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
  }, []);

  const triggerImpact = useCallback(async () => {
    if (Platform.OS === 'web') {
      return;
    }
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }, []);

  return { triggerSuccess, triggerError, triggerImpact };
}
