/**
 * MARKIR — 3-slide onboarding flow
 */

import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import PagerView from 'react-native-pager-view';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { MascotConeFAB } from '../../components/neo3d/MascotConeFAB';
import { ClayButton } from '../../components/ui/ClayButton';

const ONBOARDING_KEY = '@markir/onboarding_complete';

export async function markOnboardingComplete(): Promise<void> {
  await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
}

export async function isOnboardingComplete(): Promise<boolean> {
  const val = await AsyncStorage.getItem(ONBOARDING_KEY);
  return val === 'true';
}

const SLIDE_ICONS: (keyof typeof Ionicons.glyphMap)[] = [
  'scan-outline',
  'receipt-outline',
  'wallet-outline',
];

export const OnboardingScreen = () => {
  const { t } = useTranslation();
  const { tokens } = useTheme();
  const navigation = useNavigation<any>();
  const pagerRef = useRef<PagerView>(null);
  const [page, setPage] = useState(0);

  const slides = [
    { title: t('onboarding.slide1Title'), desc: t('onboarding.slide1Desc') },
    { title: t('onboarding.slide2Title'), desc: t('onboarding.slide2Desc') },
    { title: t('onboarding.slide3Title'), desc: t('onboarding.slide3Desc') },
  ];

  const finish = async () => {
    await markOnboardingComplete();
    navigation.replace('Login');
  };

  const handleNext = () => {
    if (page < slides.length - 1) {
      pagerRef.current?.setPage(page + 1);
    } else {
      void finish();
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: tokens.colors.background }]}>
      <TouchableOpacity style={styles.skipBtn} onPress={() => void finish()}>
        <Text style={[styles.skipText, { color: tokens.colors.onSurfaceVariant }]}>
          {t('common.skip')}
        </Text>
      </TouchableOpacity>

      <PagerView
        ref={pagerRef}
        style={styles.pager}
        initialPage={0}
        onPageSelected={(e) => setPage(e.nativeEvent.position)}
      >
        {slides.map((slide, index) => (
          <View key={slide.title} style={styles.slide}>
            <Animated.View entering={FadeIn.duration(600)} style={styles.mascotWrap}>
              <MascotConeFAB size={120} />
            </Animated.View>
            <Animated.View
              entering={FadeInDown.delay(200).duration(500)}
              style={[styles.iconBadge, { backgroundColor: tokens.colors.surfaceContainer }]}
            >
              <Ionicons
                name={SLIDE_ICONS[index]}
                size={28}
                color={tokens.colors.primaryContainer}
              />
            </Animated.View>
            <Animated.Text
              entering={FadeInDown.delay(300).duration(500)}
              style={[styles.title, { color: tokens.colors.onSurface }]}
            >
              {slide.title}
            </Animated.Text>
            <Animated.Text
              entering={FadeInDown.delay(400).duration(500)}
              style={[styles.desc, { color: tokens.colors.onSurfaceVariant }]}
            >
              {slide.desc}
            </Animated.Text>
          </View>
        ))}
      </PagerView>

      <View style={styles.footer}>
        <View style={styles.dots}>
          {slides.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                {
                  backgroundColor:
                    i === page ? tokens.colors.accentOrange : tokens.colors.outlineVariant,
                  width: i === page ? 24 : 8,
                },
              ]}
            />
          ))}
        </View>

        <ClayButton
          label={page === slides.length - 1 ? t('common.getStarted') : t('common.next')}
          onPress={handleNext}
          variant="accent"
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  skipBtn: {
    alignSelf: 'flex-end',
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  skipText: { fontSize: 15, fontWeight: '600' },
  pager: { flex: 1 },
  slide: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  mascotWrap: { marginBottom: 24 },
  iconBadge: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 12,
    letterSpacing: -0.5,
  },
  desc: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    maxWidth: 300,
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 24,
    gap: 20,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    alignItems: 'center',
  },
  dot: { height: 8, borderRadius: 4 },
});
