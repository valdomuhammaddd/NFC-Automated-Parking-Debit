/**
 * MARKIR - Subscription Screen
 * @author Valdo Muhammad
 * Fitur: Menampilkan saldo dan status membership
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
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

interface MembershipPlan {
  id: string;
  name: string;
  price: number;
  duration: string;
  benefits: string[];
}

const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'monthly',
    name: 'Premium Monthly',
    price: 50000,
    duration: '1 Bulan',
    benefits: [
      'Parkir gratis di semua lokasi MARKIR',
      'Tidak ada biaya admin',
      'Priority customer service',
      'Akses parkir 24/7',
    ],
  },
  {
    id: 'yearly',
    name: 'Premium Yearly',
    price: 500000,
    duration: '1 Tahun',
    benefits: [
      'Parkir gratis di semua lokasi MARKIR',
      'Tidak ada biaya admin',
      'Priority customer service 24/7',
      'Akses parkir 24/7',
      'Bonus voucher 100k',
      'Hemat 100k dibanding bulanan!',
    ],
  },
];

export const SubscriptionScreen = ({ navigation }: any) => {
  const { t } = useTranslation();
  const { tokens } = useTheme();
  const { colors, spacing, radius } = tokens;

  const { user } = useAppSelector((state) => state.auth);
  const isActiveMember = user?.membership_status === 'ACTIVE';
  const balance = user?.e_wallet_balance || 0;

  const getPlanAccentColor = (planId: string) =>
    planId === 'yearly' ? colors.warning : colors.marineBlue;

  const handleSubscribe = (plan: MembershipPlan) => {
    // Financial friction: explicit confirm step before any purchase intent.
    Alert.alert(
      t('subscription.subscribe', { name: plan.name }),
      t('subscription.subscribeBody', {
        currency: t('common.currency'),
        price: plan.price.toLocaleString('id-ID'),
        duration: plan.duration,
      }),
      [
        { text: t('common.cancel'), style: 'cancel' },
        {
          text: t('subscription.buyNow'),
          onPress: () => {
            // Membership purchase has no real backend yet — no Supabase RPC
            // deducts the wallet or flips `membership_status`. Claiming
            // "Purchase Successful" here would be a lie to production
            // users (money never moves, membership never activates), so
            // that fake-success path is dev-only; production gets an
            // honest "coming soon" instead — same treatment as Booking.
            if (__DEV__) {
              Alert.alert(
                t('subscription.purchaseSuccess'),
                t('subscription.purchaseSuccessBody', { name: plan.name }),
                [{ text: 'OK' }]
              );
            } else {
              Alert.alert(t('subscription.purchaseSoonTitle'), t('subscription.purchaseSoonBody'));
            }
          },
        },
      ]
    );
  };

  const handleTopUp = () => {
    navigation.navigate('TopUp');
  };

  const gradientActive = [colors.marineBlue, colors.primaryDark] as const;
  const gradientInactive = [colors.outlineVariant, colors.muted] as const;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <ScreenHeader title={t('subscription.title')} onBack={() => navigation.goBack()} showMascot />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <ClayCard
          style={[
            styles.statusCardWrapper,
            {
              margin: spacing.screenPadding,
              borderColor: isActiveMember ? colors.warning : colors.outlineVariant,
              borderWidth: isActiveMember ? 2 : 1,
            },
          ]}
          elevated={false}
        >
          <LinearGradient
            colors={isActiveMember ? [...gradientActive] : [...gradientInactive]}
            style={[styles.statusGradient, { borderRadius: radius.xl }]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.statusHeader}>
              <Ionicons
                name={isActiveMember ? 'star' : 'star-outline'}
                size={48}
                color={isActiveMember ? colors.warning : colors.white}
              />
              <View style={styles.statusInfo}>
                <Text style={[styles.statusTitle, { color: colors.white }]}>
                  {isActiveMember ? t('subscription.premiumMember') : t('subscription.freeMember')}
                </Text>
                <Text style={[styles.statusSubtitle, { color: colors.onPrimaryContainer }]}>
                  {isActiveMember
                    ? t('subscription.activeUntil', { date: '31 Des 2025' })
                    : t('subscription.upgradePrompt')}
                </Text>
              </View>
            </View>
            {isActiveMember && (
              <View style={[styles.activeBenefits, { borderTopColor: 'rgba(255,255,255,0.25)' }]}>
                <View style={styles.benefitRow}>
                  <Ionicons name="checkmark-circle" size={20} color={colors.success} />
                  <Text style={[styles.benefitText, { color: colors.white }]}>
                    {t('subscription.benefitFreeParking')}
                  </Text>
                </View>
                <View style={styles.benefitRow}>
                  <Ionicons name="checkmark-circle" size={20} color={colors.success} />
                  <Text style={[styles.benefitText, { color: colors.white }]}>
                    {t('subscription.benefitPrioritySupport')}
                  </Text>
                </View>
              </View>
            )}
          </LinearGradient>
        </ClayCard>

        <ClayCard style={[styles.balanceCard, { marginHorizontal: spacing.screenPadding }]}>
          <View style={styles.balanceHeader}>
            <Ionicons name="wallet" size={28} color={colors.primaryContainer} />
            <Text style={[styles.balanceTitle, { color: colors.onSurface }]}>
              {t('subscription.walletBalance')}
            </Text>
          </View>
          <Text style={[styles.balanceAmount, { color: colors.primaryContainer }]}>
            {t('common.currency')} {balance.toLocaleString('id-ID')}
          </Text>
          <TouchableOpacity
            style={[
              styles.topUpButton,
              {
                backgroundColor: colors.surfaceContainer,
                borderColor: colors.primaryContainer,
                borderRadius: radius.md,
              },
            ]}
            onPress={handleTopUp}
          >
            <Ionicons name="add-circle-outline" size={20} color={colors.primaryContainer} />
            <Text style={[styles.topUpButtonText, { color: colors.primaryContainer }]}>
              {t('subscription.topUp')}
            </Text>
          </TouchableOpacity>
        </ClayCard>

        <Text
          style={[
            styles.sectionTitle,
            { color: colors.onSurface, marginHorizontal: spacing.screenPadding },
          ]}
        >
          {t('subscription.plansTitle')}
        </Text>

        {MEMBERSHIP_PLANS.map((plan) => {
          const accentColor = getPlanAccentColor(plan.id);
          return (
            <ClayCard
              key={plan.id}
              style={[
                styles.planCard,
                {
                  marginHorizontal: spacing.screenPadding,
                  borderLeftColor: accentColor,
                  borderLeftWidth: 4,
                },
              ]}
            >
              <View style={styles.planHeader}>
                <View>
                  <Text style={[styles.planName, { color: colors.onSurface }]}>{plan.name}</Text>
                  <Text style={[styles.planDuration, { color: colors.onSurfaceVariant }]}>
                    {plan.duration}
                  </Text>
                </View>
                <View style={styles.planPriceContainer}>
                  <Text style={[styles.planPrice, { color: colors.primaryContainer }]}>
                    {t('common.currency')} {plan.price.toLocaleString('id-ID')}
                  </Text>
                </View>
              </View>

              <View style={styles.benefitsList}>
                <Text style={[styles.benefitsTitle, { color: colors.onSurface }]}>
                  {t('subscription.benefits')}
                </Text>
                {plan.benefits.map((benefit, index) => (
                  <View key={index} style={styles.benefitItem}>
                    <Ionicons name="checkmark-circle" size={18} color={colors.success} />
                    <Text style={[styles.benefitItemText, { color: colors.onSurface }]}>
                      {benefit}
                    </Text>
                  </View>
                ))}
              </View>

              <ClayButton
                label={t('subscription.buyNow')}
                onPress={() => handleSubscribe(plan)}
                variant={plan.id === 'yearly' ? 'accent' : 'primary'}
                style={[
                  styles.subscribeButton,
                  plan.id === 'yearly'
                    ? undefined
                    : { backgroundColor: colors.marineBlue, borderBottomColor: colors.primaryDark },
                ]}
              />
            </ClayCard>
          );
        })}

        <ClayCard
          style={[
            styles.infoBox,
            {
              margin: spacing.screenPadding,
              borderLeftColor: colors.primaryContainer,
              borderLeftWidth: 4,
              backgroundColor: colors.surfaceContainer,
            },
          ]}
          elevated={false}
        >
          <Ionicons name="information-circle" size={24} color={colors.primaryContainer} />
          <View style={styles.infoTextContainer}>
            <Text style={[styles.infoTitle, { color: colors.onSurface }]}>
              {t('subscription.infoTitle')}
            </Text>
            <Text style={[styles.infoText, { color: colors.onSurfaceVariant }]}>
              {t('subscription.infoText')}
            </Text>
          </View>
        </ClayCard>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  statusCardWrapper: {
    padding: 0,
    overflow: 'hidden',
    marginBottom: 16,
  },
  statusGradient: {
    padding: 20,
  },
  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  statusInfo: {
    marginLeft: 16,
    flex: 1,
  },
  statusTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 4,
  },
  statusSubtitle: {
    fontSize: 14,
  },
  activeBenefits: {
    paddingTop: 16,
    borderTopWidth: 1,
  },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  benefitText: {
    fontSize: 14,
    marginLeft: 8,
    fontWeight: '500',
  },
  balanceCard: {
    padding: 20,
    marginBottom: 24,
  },
  balanceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  balanceTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 12,
  },
  balanceAmount: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 16,
  },
  topUpButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderWidth: 1,
  },
  topUpButtonText: {
    fontSize: 15,
    fontWeight: '600',
    marginLeft: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
  },
  planCard: {
    padding: 20,
    marginBottom: 16,
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  planName: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 4,
  },
  planDuration: {
    fontSize: 14,
  },
  planPriceContainer: {
    alignItems: 'flex-end',
  },
  planPrice: {
    fontSize: 24,
    fontWeight: '700',
  },
  benefitsList: {
    marginBottom: 16,
  },
  benefitsTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 12,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  benefitItemText: {
    fontSize: 13,
    marginLeft: 8,
    flex: 1,
    lineHeight: 18,
  },
  subscribeButton: {
    height: 52,
  },
  infoBox: {
    flexDirection: 'row',
    padding: 16,
  },
  infoTextContainer: {
    marginLeft: 12,
    flex: 1,
  },
  infoTitle: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 13,
    lineHeight: 20,
  },
});
