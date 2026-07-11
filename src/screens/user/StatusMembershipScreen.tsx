/**
 * MARKIR - Status Membership Screen
 * Membership Management & Benefits
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTranslation } from 'react-i18next';
import { useAppSelector } from '../../redux/hooks';
import { useTheme } from '../../theme/ThemeContext';
import { ScreenHeader } from '../../components/ui/ScreenHeader';
import { ClayCard } from '../../components/ui/ClayCard';
import { ClayButton } from '../../components/ui/ClayButton';
import { useHaptics } from '../../hooks/useHaptics';

export const StatusMembershipScreen = ({ navigation }: any) => {
  const { t } = useTranslation();
  const { tokens } = useTheme();
  const { triggerImpact } = useHaptics();
  const { colors, spacing, typography, shadows, radius } = tokens;
  const { user } = useAppSelector((state) => state.auth);

  const isActive = user?.membership_status === 'ACTIVE';
  const expiryDate = '01 Januari 2026';

  const benefits = [
    { id: 1, titleKey: 'membership.benefit1Title', descriptionKey: 'membership.benefit1Desc', icon: 'pricetag' },
    { id: 2, titleKey: 'membership.benefit2Title', descriptionKey: 'membership.benefit2Desc', icon: 'headset' },
    { id: 3, titleKey: 'membership.benefit3Title', descriptionKey: 'membership.benefit3Desc', icon: 'car-sport' },
    { id: 4, titleKey: 'membership.benefit4Title', descriptionKey: 'membership.benefit4Desc', icon: 'stats-chart' },
  ];

  const handleUpgrade = () => {
    void triggerImpact();
    navigation.navigate('Subscription');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.surface }]} edges={['top']}>
      <ScreenHeader
        title={t('membership.title')}
        onBack={() => navigation.goBack()}
      />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={[styles.cardSection, { padding: spacing.screenPadding }]}>
          <LinearGradient
            colors={
              isActive
                ? [colors.primaryContainer, colors.primaryDark]
                : [colors.muted, colors.outlineVariant]
            }
            style={[styles.membershipCard, shadows.card, { borderRadius: radius.xl }]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.cardHeader}>
              <Ionicons name="diamond" size={32} color={colors.white} />
              <View style={styles.statusBadge}>
                <Text style={[styles.statusText, { color: colors.white }]}>
                  {isActive ? t('membership.active') : t('membership.free')}
                </Text>
              </View>
            </View>

            <Text style={[styles.memberName, { color: colors.white }]}>{user?.name || 'User'}</Text>
            <Text style={[styles.memberEmail, { color: 'rgba(255, 255, 255, 0.8)' }]}>{user?.email}</Text>

            <View style={styles.cardDivider} />

            <View style={styles.cardFooter}>
              <View>
                <Text style={[styles.footerLabel, { color: 'rgba(255, 255, 255, 0.7)' }]}>
                  {t('membership.memberSince')}
                </Text>
                <Text style={[styles.footerValue, { color: colors.white }]}>November 2025</Text>
              </View>
              {isActive && (
                <View style={styles.expirySection}>
                  <Text style={[styles.footerLabel, { color: 'rgba(255, 255, 255, 0.7)' }]}>
                    {t('membership.validUntil')}
                  </Text>
                  <Text style={[styles.footerValue, { color: colors.white }]}>{expiryDate}</Text>
                </View>
              )}
            </View>
          </LinearGradient>
        </View>

        <View style={[styles.benefitsSection, { paddingHorizontal: spacing.screenPadding }]}>
          <Text style={[styles.sectionTitle, { color: colors.onSurface, fontSize: typography.title.fontSize }]}>
            {isActive ? t('membership.premiumBenefits') : t('membership.benefitsIfUpgrade')}
          </Text>

          {benefits.map((benefit) => (
            <ClayCard key={benefit.id} style={styles.benefitItem}>
              <View style={styles.benefitRow}>
                <View
                  style={[
                    styles.benefitIcon,
                    {
                      backgroundColor: isActive
                        ? `${colors.success}1A`
                        : colors.surfaceContainerLow,
                    },
                  ]}
                >
                  <Ionicons
                    name={benefit.icon as any}
                    size={24}
                    color={isActive ? colors.success : colors.onSurfaceVariant}
                  />
                </View>
                <View style={styles.benefitContent}>
                  <Text style={[styles.benefitTitle, { color: colors.onSurface }]}>
                    {t(benefit.titleKey)}
                  </Text>
                  <Text style={[styles.benefitDescription, { color: colors.onSurfaceVariant }]}>
                    {t(benefit.descriptionKey)}
                  </Text>
                </View>
                {isActive && (
                  <Ionicons name="checkmark-circle" size={24} color={colors.success} />
                )}
              </View>
            </ClayCard>
          ))}
        </View>

        <View style={[styles.ctaSection, { paddingHorizontal: spacing.screenPadding }]}>
          {isActive ? (
            <>
              <ClayButton
                label={t('membership.renewMembership')}
                onPress={handleUpgrade}
                variant="accent"
              />
              <Text style={[styles.ctaHelper, { color: colors.onSurfaceVariant }]}>
                {t('membership.renewDiscount')}
              </Text>
            </>
          ) : (
            <>
              <ClayButton
                label={t('membership.upgrade')}
                onPress={handleUpgrade}
                variant="primary"
              />
              <Text style={[styles.ctaHelper, { color: colors.onSurfaceVariant }]}>
                {t('membership.upgradePriceHint')}
              </Text>
            </>
          )}
        </View>

        <ClayCard
          style={[
            styles.infoBox,
            {
              marginHorizontal: spacing.screenPadding,
              borderLeftWidth: 4,
              borderLeftColor: colors.primaryContainer,
              backgroundColor: `${colors.primaryContainer}0D`,
            },
          ]}
        >
          <View style={styles.infoRow}>
            <Ionicons name="information-circle" size={24} color={colors.primaryContainer} />
            <Text style={[styles.infoText, { color: colors.onSurface }]}>
              {t('membership.cancellationInfo')}
            </Text>
          </View>
        </ClayCard>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingBottom: 32 },
  cardSection: {},
  membershipCard: { padding: 24 },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  statusBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusText: { fontSize: 12, fontWeight: '700', letterSpacing: 1 },
  memberName: { fontSize: 24, fontWeight: '700', marginBottom: 4 },
  memberEmail: { fontSize: 14, marginBottom: 20 },
  cardDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    marginVertical: 20,
  },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between' },
  expirySection: { alignItems: 'flex-end' },
  footerLabel: { fontSize: 12, marginBottom: 4 },
  footerValue: { fontSize: 14, fontWeight: '600' },
  benefitsSection: { paddingTop: 0 },
  sectionTitle: { fontWeight: '700', marginBottom: 16 },
  benefitItem: { marginBottom: 12, padding: 16 },
  benefitRow: { flexDirection: 'row', alignItems: 'center' },
  benefitIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  benefitContent: { flex: 1 },
  benefitTitle: { fontSize: 16, fontWeight: '600', marginBottom: 4 },
  benefitDescription: { fontSize: 14 },
  ctaSection: { paddingTop: 8, paddingBottom: 16 },
  ctaHelper: { fontSize: 14, textAlign: 'center', marginTop: 12 },
  infoBox: { marginBottom: 32, padding: 16 },
  infoRow: { flexDirection: 'row', alignItems: 'flex-start' },
  infoText: { flex: 1, fontSize: 13, marginLeft: 12, lineHeight: 20 },
});
