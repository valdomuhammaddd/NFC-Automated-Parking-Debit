import React, { useCallback } from 'react';
import {
  View,
  ScrollView,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { useAppSelector } from '../../redux/hooks';
import { useTheme } from '../../theme/ThemeContext';
import { useProfileQuery } from '../../hooks/queries/useProfileQuery';
import { useHaptics } from '../../hooks/useHaptics';
import {
  MarkirSkeletonWalletCard,
  MarkirSkeletonFeatureGrid,
} from '../../components/common/MarkirSkeleton';

export const UserHomeScreen = () => {
  const { t } = useTranslation();
  const { tokens } = useTheme();
  const navigation = useNavigation<any>();
  const { user } = useAppSelector((state) => state.auth);
  const { currentUser, balance } = useAppSelector((state) => state.user);
  const { data: profile, isPending: isProfilePending } = useProfileQuery(user?.id);
  const { triggerImpact } = useHaptics();

  const displayName = currentUser?.name || user?.name || 'User';
  const displayBalance =
    profile?.saldo_ewallet ??
    balance ??
    currentUser?.balance ??
    currentUser?.e_wallet_balance ??
    user?.e_wallet_balance ??
    user?.balance ??
    0;

  const showWalletSkeleton = isProfilePending && profile === undefined;

  const handleNavigate = useCallback(
    (screenName: string) => {
      void triggerImpact();
      const parent = navigation.getParent();
      if (parent) {
        parent.navigate(screenName as never);
      } else {
        navigation.navigate(screenName as never);
      }
    },
    [navigation, triggerImpact]
  );

  const handleTopUp = useCallback(() => {
    void triggerImpact();
    const parent = navigation.getParent();
    if (parent) {
      parent.navigate('TopUp');
    }
  }, [navigation, triggerImpact]);

  const showPayInfo = useCallback(() => {
    void triggerImpact();
    Alert.alert(t('home.payInfoTitle'), t('home.payInfoBody'));
  }, [triggerImpact, t]);

  const features = [
    // Parking payment is petugas-initiated (they tap your vehicle's NFC
    // tag at the gate) — there is no self-scan screen in the user app,
    // so this tile explains the flow instead of navigating anywhere.
    { id: 1, icon: 'card' as const, labelKey: 'home.pay', screen: null, onPress: showPayInfo },
    { id: 2, icon: 'car-sport' as const, labelKey: 'home.findParking', screen: 'FindParking' },
    { id: 3, icon: 'time' as const, labelKey: 'home.history', screen: 'History' },
    { id: 4, icon: 'car' as const, labelKey: 'home.vehicles', screen: 'Vehicles' },
    // Booking has no real backend yet (no `bookings` table, no persistence,
    // no wallet integration — "Confirm" just shows a fake success alert).
    // Hidden in production so the app doesn't advertise a non-functional
    // feature; keep visible in dev so it stays on our radar until it's built.
    ...(__DEV__ ? [{ id: 5, icon: 'calendar' as const, labelKey: 'home.booking', screen: 'Booking' }] : []),
    { id: 6, icon: 'ribbon' as const, labelKey: 'home.subscription', screen: 'Subscription' },
    { id: 7, icon: 'pricetag' as const, labelKey: 'home.promotion', screen: 'Promotion' },
    { id: 8, icon: 'help-circle' as const, labelKey: 'home.help', screen: 'Help' },
  ];

  const { colors, shadows, spacing } = tokens;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: spacing.screenPadding, paddingBottom: 32 }}
      >
        <View style={styles.header}>
          <View style={styles.headerTextBlock}>
            <Text style={[styles.greeting, { color: colors.onSurfaceVariant }]}>
              {t('home.greeting')}
            </Text>
            <Text style={[styles.username, { color: colors.onSurface }]}>{displayName}</Text>
          </View>
          <TouchableOpacity
            style={[styles.avatarButton, shadows.tile, { borderColor: colors.outlineVariant, backgroundColor: colors.card }]}
            onPress={() => navigation.navigate('Account')}
            activeOpacity={0.8}
          >
            <View style={[styles.avatarInner, { backgroundColor: colors.surfaceContainerLow }]}>
              <Ionicons name="person" size={26} color={colors.primaryContainer} />
            </View>
          </TouchableOpacity>
        </View>

        {showWalletSkeleton ? (
          <MarkirSkeletonWalletCard />
        ) : (
        <View
          style={[
            styles.walletCard,
            shadows.card,
            {
              backgroundColor: colors.primaryContainer,
              borderTopColor: colors.primaryLight,
              borderBottomColor: colors.primaryDark,
            },
          ]}
        >
          <View style={styles.walletGloss} />
          <View style={{ padding: spacing.screenPadding }}>
            <Text style={styles.balanceLabel}>{t('home.walletBalance')}</Text>
            <Text style={styles.balanceAmount}>
              {t('common.currency')} {Number(displayBalance).toLocaleString('id-ID')}
            </Text>
            <TouchableOpacity
              style={[styles.topUpButton, shadows.clayButton, { backgroundColor: colors.accentOrange, borderBottomColor: colors.accentOrangeDark }]}
              onPress={handleTopUp}
              activeOpacity={0.85}
            >
              <Ionicons name="add" size={20} color={colors.white} />
              <Text style={styles.topUpText}>{t('home.topUp')}</Text>
            </TouchableOpacity>
          </View>
        </View>
        )}

        <Text style={[styles.sectionTitle, { color: colors.onSurface }]}>
          {t('home.quickAccess')}
        </Text>
        {showWalletSkeleton ? (
          <MarkirSkeletonFeatureGrid />
        ) : (
        <View style={styles.featuresGrid}>
          {features.map((feature) => (
            <TouchableOpacity
              key={feature.id}
              style={styles.gridCell}
              onPress={() => (feature.onPress ? feature.onPress() : handleNavigate(feature.screen!))}
              activeOpacity={0.82}
            >
              <View
                style={[
                  styles.featureTile,
                  shadows.tile,
                  { backgroundColor: colors.card, borderColor: colors.outlineVariant },
                ]}
              >
                <View style={[styles.featureIconWell, { backgroundColor: colors.surfaceContainerLow }]}>
                  <Ionicons name={feature.icon} size={28} color={colors.primaryContainer} />
                </View>
              </View>
              <Text style={[styles.featureLabel, { color: colors.onSurface }]}>
                {t(feature.labelKey)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    paddingBottom: 8,
  },
  headerTextBlock: { flex: 1 },
  greeting: { fontSize: 15, fontWeight: '500', marginBottom: 4 },
  username: { fontSize: 26, fontWeight: '800', letterSpacing: -0.5 },
  avatarButton: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInner: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  walletCard: {
    marginTop: 20,
    marginBottom: 28,
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 1,
  },
  walletGloss: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '45%',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderBottomLeftRadius: 80,
    borderBottomRightRadius: 80,
  },
  balanceLabel: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.82)',
    fontWeight: '600',
    marginBottom: 6,
  },
  balanceAmount: {
    fontSize: 34,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 20,
  },
  topUpButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingVertical: 12,
    paddingHorizontal: 22,
    borderRadius: 16,
    borderBottomWidth: 4,
    gap: 6,
  },
  topUpText: { color: '#FFFFFF', fontSize: 16, fontWeight: '800' },
  sectionTitle: { fontSize: 18, fontWeight: '800', marginBottom: 18 },
  featuresGrid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -6 },
  gridCell: { width: '25%', alignItems: 'center', paddingHorizontal: 6, marginBottom: 22 },
  featureTile: {
    width: 68,
    height: 68,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  featureIconWell: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureLabel: { fontSize: 11, textAlign: 'center', fontWeight: '600', marginTop: 8 },
});
