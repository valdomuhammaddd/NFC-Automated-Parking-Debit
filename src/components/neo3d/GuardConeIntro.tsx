/**
 * MARKIR - Guard Cone hero intro (Lottie splash)
 */

import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, Platform, ActivityIndicator } from 'react-native';
import LottieView from 'lottie-react-native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../theme/ThemeContext';
import { MascotConeFAB } from './MascotConeFAB';
import { Assets } from '../../constants/Assets';

interface GuardConeIntroProps {
  onAnimationFinish: () => void;
  waitingForReady?: boolean;
}

const FALLBACK_DURATION_MS = 2400;
const NATIVE_LOTTIE_TIMEOUT_MS = 4000;

export function GuardConeIntro({ onAnimationFinish, waitingForReady = false }: GuardConeIntroProps) {
  const { tokens } = useTheme();
  const { t } = useTranslation();
  const { colors } = tokens;
  const animationRef = useRef<LottieView>(null);
  const [animationDone, setAnimationDone] = useState(false);
  const [lottieFailed, setLottieFailed] = useState(false);
  const finishCalled = useRef(false);

  useEffect(() => {
    if (animationDone && !waitingForReady && !finishCalled.current) {
      finishCalled.current = true;
      onAnimationFinish();
    }
  }, [animationDone, waitingForReady, onAnimationFinish]);

  useEffect(() => {
    const timer = setTimeout(
      () => setAnimationDone(true),
      Platform.OS === 'web' ? FALLBACK_DURATION_MS : NATIVE_LOTTIE_TIMEOUT_MS
    );
    return () => clearTimeout(timer);
  }, []);

  const handleLottieFinish = (isCancelled?: boolean) => {
    if (isCancelled) {
      return;
    }
    setAnimationDone(true);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {Platform.OS === 'web' || lottieFailed ? (
        <MascotConeFAB size={160} />
      ) : (
        <LottieView
          ref={animationRef}
          source={Assets.animations.guardConeIntro}
          autoPlay
          loop={false}
          style={styles.lottie}
          onAnimationFinish={handleLottieFinish}
          onAnimationFailure={() => setLottieFailed(true)}
        />
      )}

      <Text style={[styles.title, { color: colors.primaryContainer }]}>{t('common.appName')}</Text>
      <Text style={[styles.tagline, { color: colors.onSurfaceVariant }]}>{t('splash.tagline')}</Text>

      {animationDone && waitingForReady ? (
        <View style={styles.waitRow}>
          <ActivityIndicator size="small" color={colors.primaryContainer} />
          <Text style={[styles.waitText, { color: colors.onSurfaceVariant }]}>
            {t('splash.preparing')}
          </Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  lottie: {
    width: 220,
    height: 220,
  },
  title: {
    fontSize: 36,
    fontWeight: '800',
    marginTop: 16,
    letterSpacing: 3,
  },
  tagline: {
    fontSize: 16,
    marginTop: 8,
    fontWeight: '500',
    textAlign: 'center',
  },
  waitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 28,
    gap: 10,
  },
  waitText: {
    fontSize: 14,
    fontWeight: '500',
  },
});
