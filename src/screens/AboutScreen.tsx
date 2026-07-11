/**
 * MARKIR - About Screen
 * Professional redesign with claymorphic cards and i18n
 * @author Valdo Muhammad
 */

import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Linking,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { ClayCard } from '../components/ui/ClayCard';
import { ScreenHeader } from '../components/ui/ScreenHeader';
import { MascotConeFAB } from '../components/neo3d/MascotConeFAB';
import { useTheme } from '../theme/ThemeContext';

const INSTAGRAM_URL = 'https://instagram.com/valdomuhammadd';

interface AboutScreenProps {
  navigation?: {
    goBack: () => void;
  };
}

const FEATURES = [
  { icon: 'phone-portrait' as const, titleKey: 'about.nfcTitle', descKey: 'about.nfcDesc' },
  { icon: 'people' as const, titleKey: 'about.rbacTitle', descKey: 'about.rbacDesc' },
  { icon: 'wallet' as const, titleKey: 'about.walletTitle', descKey: 'about.walletDesc' },
] as const;

const TECH_ITEMS = [
  { labelKey: 'about.appVersionLabel', valueKey: 'about.appVersionValue' },
  { labelKey: 'about.platformLabel', valueKey: 'about.platformValue' },
  { labelKey: 'about.notesLabel', valueKey: 'about.notesValue' },
] as const;

export const AboutScreen = ({ navigation }: AboutScreenProps) => {
  const { t } = useTranslation();
  const { tokens } = useTheme();
  const { colors, spacing, typography, radius } = tokens;

  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: {
          flex: 1,
          backgroundColor: colors.background,
        },
        scrollContent: {
          paddingBottom: spacing.xl + spacing.lg,
        },
        heroSection: {
          alignItems: 'center',
          paddingVertical: spacing.xl,
          paddingHorizontal: spacing.lg,
          backgroundColor: colors.surface,
        },
        appName: {
          ...typography.headline,
          color: colors.primaryContainer,
          marginTop: spacing.md,
          marginBottom: spacing.xs,
          letterSpacing: 1,
        },
        tagline: {
          ...typography.body,
          color: colors.onSurfaceVariant,
          marginBottom: spacing.md,
        },
        versionBadge: {
          backgroundColor: colors.surfaceContainerLow,
          paddingHorizontal: spacing.md,
          paddingVertical: spacing.xs,
          borderRadius: radius.full,
        },
        versionText: {
          ...typography.caption,
          color: colors.primaryContainer,
          fontWeight: '600',
        },
        card: {
          marginHorizontal: spacing.lg,
          marginTop: spacing.lg,
          padding: spacing.lg,
        },
        cardHeader: {
          flexDirection: 'row',
          alignItems: 'center',
          marginBottom: spacing.md,
        },
        cardTitle: {
          ...typography.title,
          color: colors.onSurface,
          marginLeft: spacing.sm,
        },
        cardText: {
          ...typography.body,
          color: colors.onSurfaceVariant,
          lineHeight: 24,
          marginBottom: spacing.md,
        },
        highlightBox: {
          backgroundColor: colors.surfaceContainerLow,
          padding: spacing.md,
          borderRadius: radius.md,
          borderLeftWidth: 4,
          borderLeftColor: colors.primaryContainer,
        },
        highlightText: {
          ...typography.body,
          color: colors.onSurface,
          lineHeight: 22,
        },
        boldText: {
          fontWeight: '700',
          color: colors.primaryContainer,
        },
        featureItem: {
          flexDirection: 'row',
          marginBottom: spacing.lg,
        },
        featureIcon: {
          width: 40,
          height: 40,
          borderRadius: 20,
          backgroundColor: colors.surfaceContainerLow,
          justifyContent: 'center',
          alignItems: 'center',
          marginRight: spacing.md,
        },
        featureContent: {
          flex: 1,
        },
        featureTitle: {
          ...typography.body,
          fontWeight: '700',
          color: colors.onSurface,
          marginBottom: spacing.xs,
        },
        featureDesc: {
          ...typography.caption,
          color: colors.onSurfaceVariant,
          lineHeight: 20,
        },
        developerRole: {
          ...typography.body,
          color: colors.primaryContainer,
          fontWeight: '600',
          marginBottom: spacing.lg,
          fontStyle: 'italic',
        },
        infoGrid: {
          gap: spacing.lg,
        },
        infoItem: {
          paddingBottom: spacing.md,
          borderBottomWidth: 1,
          borderBottomColor: colors.outlineVariant,
        },
        infoLabel: {
          ...typography.label,
          color: colors.onSurfaceVariant,
          textTransform: 'uppercase',
          marginBottom: spacing.xs,
        },
        infoValue: {
          ...typography.body,
          color: colors.onSurface,
          lineHeight: 22,
        },
        contactButton: {
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: colors.primaryContainer,
          paddingVertical: spacing.sm,
          paddingHorizontal: spacing.md,
          borderRadius: radius.sm,
          alignSelf: 'flex-start',
        },
        contactText: {
          ...typography.body,
          color: colors.onPrimary,
          fontWeight: '600',
          marginLeft: spacing.xs,
        },
        techGrid: {
          gap: spacing.md,
        },
        techItem: {
          paddingBottom: spacing.md,
          borderBottomWidth: 1,
          borderBottomColor: colors.outlineVariant,
        },
        techLabel: {
          ...typography.label,
          color: colors.onSurfaceVariant,
          textTransform: 'uppercase',
          marginBottom: spacing.xs,
        },
        techValue: {
          ...typography.body,
          color: colors.onSurface,
        },
        footer: {
          alignItems: 'center',
          marginTop: spacing.xl,
          paddingVertical: spacing.lg,
        },
        copyright: {
          ...typography.caption,
          color: colors.onSurface,
          fontWeight: '600',
          marginBottom: spacing.xs,
        },
        footerText: {
          ...typography.label,
          color: colors.onSurfaceVariant,
        },
      }),
    [colors, spacing, typography, radius]
  );

  return (
    <SafeAreaView style={styles.container} edges={navigation ? ['top'] : undefined}>
      {navigation ? (
        <ScreenHeader
          title={t('about.title')}
          onBack={() => navigation.goBack()}
          showMascot
        />
      ) : null}

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.heroSection}>
          <MascotConeFAB size={100} />
          <Text style={styles.appName}>{t('about.appName')}</Text>
          <Text style={styles.tagline}>{t('about.tagline')}</Text>
          <View style={styles.versionBadge}>
            <Text style={styles.versionText}>{t('about.version')}</Text>
          </View>
        </View>

        <ClayCard style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="bulb" size={24} color={colors.primaryContainer} />
            <Text style={styles.cardTitle}>{t('about.visionTitle')}</Text>
          </View>
          <Text style={styles.cardText}>{t('about.visionText')}</Text>
          <View style={styles.highlightBox}>
            <Text style={styles.highlightText}>
              <Text style={styles.boldText}>{t('about.tapAndDone')}</Text>
              {' — '}
              {t('about.visionHighlightRest')}
            </Text>
          </View>
        </ClayCard>

        <ClayCard style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="key" size={24} color={colors.primaryContainer} />
            <Text style={styles.cardTitle}>{t('about.featuresTitle')}</Text>
          </View>

          {FEATURES.map((feature) => (
            <View key={feature.titleKey} style={styles.featureItem}>
              <View style={styles.featureIcon}>
                <Ionicons name={feature.icon} size={20} color={colors.primaryContainer} />
              </View>
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>{t(feature.titleKey)}</Text>
                <Text style={styles.featureDesc}>{t(feature.descKey)}</Text>
              </View>
            </View>
          ))}
        </ClayCard>

        <ClayCard style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="person-circle" size={24} color={colors.primaryContainer} />
            <Text style={styles.cardTitle}>{t('about.developerTitle')}</Text>
          </View>
          <Text style={styles.developerRole}>{t('about.developerRole')}</Text>

          <View style={styles.infoGrid}>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>{t('about.nameLabel')}</Text>
              <Text style={styles.infoValue}>{t('about.developerName')}</Text>
            </View>

            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>{t('about.institutionLabel')}</Text>
              <Text style={styles.infoValue}>{t('about.institutionValue')}</Text>
            </View>

            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>{t('about.contactLabel')}</Text>
              <TouchableOpacity onPress={() => Linking.openURL(INSTAGRAM_URL)} activeOpacity={0.75}>
                <View style={styles.contactButton}>
                  <Ionicons name="logo-instagram" size={20} color={colors.onPrimary} />
                  <Text style={styles.contactText}>{t('about.instagramHandle')}</Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </ClayCard>

        <ClayCard style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="code-slash" size={24} color={colors.primaryContainer} />
            <Text style={styles.cardTitle}>{t('about.techTitle')}</Text>
          </View>

          <View style={styles.techGrid}>
            {TECH_ITEMS.map((item) => (
              <View key={item.labelKey} style={styles.techItem}>
                <Text style={styles.techLabel}>{t(item.labelKey)}</Text>
                <Text style={styles.techValue}>{t(item.valueKey)}</Text>
              </View>
            ))}
          </View>
        </ClayCard>

        <View style={styles.footer}>
          <Text style={styles.copyright}>{t('about.copyright')}</Text>
          <Text style={styles.footerText}>{t('about.allRightsReserved')}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
