/**
 * MARKIR — Top Up / Wallet Screen (Neo-Skeuomorphic)
 */

import React, { useState } from 'react';
import {
  View,
  ScrollView,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTranslation } from 'react-i18next';
import { useAppSelector } from '../../redux/hooks';
import { useTopUpMutation } from '../../hooks/mutations/useTopUpMutation';
import { useProfileQuery } from '../../hooks/queries/useProfileQuery';
import { useHaptics } from '../../hooks/useHaptics';
import { useAppConfig } from '../../hooks/queries/useAppConfigQuery';
import { useTheme } from '../../theme/ThemeContext';
import { ClayCard } from '../../components/ui/ClayCard';
import { ClayButton } from '../../components/ui/ClayButton';
import { Badge } from '../../components/Badge';

const QUICK_AMOUNTS = [10000, 25000, 50000, 100000, 250000, 500000];

const PAYMENT_METHODS = [
  { id: 'gopay', name: 'GoPay', icon: '🟢', available: true },
  { id: 'ovo', name: 'OVO', icon: '🟣', available: true },
  { id: 'dana', name: 'DANA', icon: '🔵', available: true },
  { id: 'qris', name: 'QRIS', icon: '📱', available: true },
  { id: 'bank', name: 'Bank Transfer', icon: '🏦', available: true },
  { id: 'cc', name: 'Credit Card', icon: '💳', available: false },
];

export const TopUpScreen = ({ navigation }: any) => {
  const { t } = useTranslation();
  const { tokens } = useTheme();
  const { currentUser, balance } = useAppSelector((state) => state.user);
  const { user } = useAppSelector((state) => state.auth);
  const { data: profile } = useProfileQuery(user?.id);
  const topUpMutation = useTopUpMutation();
  const { triggerSuccess } = useHaptics();
  const { config } = useAppConfig();
  const minTopUpAmount = config.min_topup_amount;

  const [amount, setAmount] = useState('');
  const [selectedMethod, setSelectedMethod] = useState('gopay');

  const currentBalance =
    profile?.saldo_ewallet ??
    (balance ||
      currentUser?.balance ||
      currentUser?.e_wallet_balance ||
      user?.e_wallet_balance ||
      0);

  const isProcessing = topUpMutation.isPending;

  const handleQuickAmount = (value: number) => {
    setAmount(value.toString());
  };

  const handleTopUpPress = () => {
    const topUpAmount = parseInt(amount, 10);
    if (!topUpAmount || topUpAmount < minTopUpAmount) {
      Alert.alert(t('common.error'), t('topUp.minAmount', { amount: minTopUpAmount.toLocaleString('id-ID') }));
      return;
    }

    if (topUpAmount > 10000000) {
      Alert.alert(t('common.error'), t('topUp.maxAmount'));
      return;
    }

    if (!user?.id) {
      Alert.alert(t('common.error'), t('topUp.invalidSession'));
      return;
    }

    const methodName =
      PAYMENT_METHODS.find((m) => m.id === selectedMethod)?.name || selectedMethod;

    // Financial friction: require an explicit confirmation tap before any
    // money moves. This is the last checkpoint before the real Supabase
    // RPC runs, so an accidental tap on the amount/method above can never
    // silently top up the wallet.
    Alert.alert(
      t('topUp.confirmTitle'),
      t('topUp.confirmBody', {
        currency: t('common.currency'),
        amount: topUpAmount.toLocaleString('id-ID'),
        method: methodName,
      }),
      [
        { text: t('common.cancel'), style: 'cancel' },
        { text: t('topUp.confirm'), onPress: () => void submitTopUp(topUpAmount) },
      ]
    );
  };

  const submitTopUp = async (topUpAmount: number) => {
    if (!user?.id) {
      Alert.alert(t('common.error'), t('topUp.invalidSession'));
      return;
    }

    try {
      const previousBalance = currentBalance;
      const result = await topUpMutation.mutateAsync({
        userId: user.id,
        amount: topUpAmount,
        currentBalance: previousBalance,
      });

      setAmount('');

      const methodName =
        PAYMENT_METHODS.find((m) => m.id === selectedMethod)?.name || selectedMethod;

      void triggerSuccess();

      Alert.alert(
        t('topUp.successTitle'),
        t('topUp.successBody', {
          amount: topUpAmount.toLocaleString('id-ID'),
          previous: result.previousBalance.toLocaleString('id-ID'),
          new: result.newBalance.toLocaleString('id-ID'),
          method: methodName,
        })
      );

      navigation.goBack();
    } catch {
      // Rollback toast handled by mutation onError
    }
  };

  const formatCurrency = (value: string) => {
    const numericValue = value.replace(/[^0-9]/g, '');
    if (!numericValue) return '';
    return parseInt(numericValue, 10).toLocaleString('id-ID');
  };

  const gradientColors = [tokens.colors.marineBlue, tokens.colors.primaryContainer] as const;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: tokens.colors.background }]}
      showsVerticalScrollIndicator={false}
    >
      <LinearGradient colors={[...gradientColors]} style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={[styles.backIcon, { color: tokens.colors.white }]}>‹</Text>
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: tokens.colors.white }]}>{t('topUp.title')}</Text>
        <View style={styles.headerRight} />
      </LinearGradient>

      <View style={styles.contentContainer}>
        <ClayCard style={styles.balanceCard}>
          <Text style={[styles.balanceLabel, { color: tokens.colors.onSurfaceVariant }]}>
            {t('topUp.currentBalance')}
          </Text>
          <Text style={[styles.balanceValue, { color: tokens.colors.primaryContainer }]}>
            {t('common.currency')} {currentBalance.toLocaleString('id-ID')}
          </Text>
          <Badge label={t('topUp.active')} variant="success" size="small" style={styles.activeBadge} />
        </ClayCard>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: tokens.colors.onSurface }]}>
            {t('topUp.enterAmount')}
          </Text>
          <ClayCard style={styles.amountCard}>
            <Text style={[styles.currencyPrefix, { color: tokens.colors.onSurface }]}>
              {t('common.currency')}
            </Text>
            <TextInput
              style={[styles.amountInput, { color: tokens.colors.onSurface }]}
              placeholder="0"
              placeholderTextColor={tokens.colors.muted}
              keyboardType="number-pad"
              value={formatCurrency(amount)}
              onChangeText={(text) => setAmount(text.replace(/[^0-9]/g, ''))}
            />
          </ClayCard>
          <Text style={[styles.amountHint, { color: tokens.colors.onSurfaceVariant }]}>
            {t('topUp.amountHint')}
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: tokens.colors.onSurface }]}>
            {t('topUp.quickAmounts')}
          </Text>
          <View style={styles.quickAmountGrid}>
            {QUICK_AMOUNTS.map((value) => {
              const isActive = amount === value.toString();
              return (
                <TouchableOpacity
                  key={value}
                  style={[
                    styles.quickAmountButton,
                    {
                      backgroundColor: isActive ? tokens.colors.accentOrange : tokens.colors.card,
                      borderColor: isActive ? tokens.colors.accentOrangeDark : tokens.colors.outlineVariant,
                    },
                  ]}
                  onPress={() => handleQuickAmount(value)}
                >
                  <Text
                    style={[
                      styles.quickAmountText,
                      { color: isActive ? tokens.colors.white : tokens.colors.onSurface },
                    ]}
                  >
                    {value >= 1000000 ? `${value / 1000000}M` : `${value / 1000}K`}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: tokens.colors.onSurface }]}>
            {t('topUp.paymentMethod')}
          </Text>
          <ClayCard style={styles.paymentCard}>
            {PAYMENT_METHODS.map((method, index) => (
              <View key={method.id}>
                <TouchableOpacity
                  style={[styles.paymentMethod, !method.available && styles.paymentMethodDisabled]}
                  onPress={() => method.available && setSelectedMethod(method.id)}
                  disabled={!method.available}
                >
                  <View style={styles.paymentMethodLeft}>
                    <View
                      style={[
                        styles.radioButton,
                        { borderColor: tokens.colors.outline },
                        selectedMethod === method.id && {
                          borderColor: tokens.colors.primaryContainer,
                        },
                      ]}
                    >
                      {selectedMethod === method.id && (
                        <View
                          style={[
                            styles.radioButtonInner,
                            { backgroundColor: tokens.colors.primaryContainer },
                          ]}
                        />
                      )}
                    </View>
                    <Text style={styles.paymentIcon}>{method.icon}</Text>
                    <Text style={[styles.paymentName, { color: tokens.colors.onSurface }]}>
                      {method.name}
                    </Text>
                  </View>
                  {!method.available && (
                    <Badge label={t('topUp.soon')} variant="default" size="small" />
                  )}
                </TouchableOpacity>
                {index < PAYMENT_METHODS.length - 1 && (
                  <View style={[styles.paymentDivider, { backgroundColor: tokens.colors.outlineVariant }]} />
                )}
              </View>
            ))}
          </ClayCard>
        </View>

        {amount && parseInt(amount, 10) >= minTopUpAmount && (
          <ClayCard style={styles.summaryCard}>
            <Text style={[styles.summaryTitle, { color: tokens.colors.onSurface }]}>
              {t('topUp.summary')}
            </Text>
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { color: tokens.colors.onSurfaceVariant }]}>
                {t('topUp.topUpAmount')}
              </Text>
              <Text style={[styles.summaryValue, { color: tokens.colors.onSurface }]}>
                {t('common.currency')} {parseInt(amount, 10).toLocaleString('id-ID')}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { color: tokens.colors.onSurfaceVariant }]}>
                {t('topUp.adminFee')}
              </Text>
              <Text style={[styles.summaryValue, { color: tokens.colors.onSurface }]}>
                {t('common.currency')} 0
              </Text>
            </View>
            <View style={[styles.summaryDivider, { backgroundColor: tokens.colors.outlineVariant }]} />
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryTotalLabel, { color: tokens.colors.primaryContainer }]}>
                {t('topUp.totalPayment')}
              </Text>
              <Text style={[styles.summaryTotalValue, { color: tokens.colors.primaryContainer }]}>
                {t('common.currency')} {parseInt(amount, 10).toLocaleString('id-ID')}
              </Text>
            </View>
          </ClayCard>
        )}

        <ClayButton
          label={isProcessing ? t('topUp.processing') : t('topUp.confirm')}
          onPress={handleTopUpPress}
          loading={isProcessing}
          disabled={isProcessing}
          variant="accent"
          style={styles.topUpButton}
        />

        <ClayCard style={styles.infoCard}>
          <Text style={styles.infoIcon}>ℹ️</Text>
          <View style={styles.infoTextContainer}>
            <Text style={[styles.infoTitle, { color: tokens.colors.onSurface }]}>
              {t('topUp.infoTitle')}
            </Text>
            <Text style={[styles.infoText, { color: tokens.colors.onSurfaceVariant }]}>
              {t('topUp.infoText')}
            </Text>
          </View>
        </ClayCard>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 60,
    paddingBottom: 28,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  backButton: { width: 44, height: 44, justifyContent: 'center', alignItems: 'center' },
  backIcon: { fontSize: 38, fontWeight: '700' },
  headerTitle: { fontSize: 22, fontWeight: '700', letterSpacing: 0.5 },
  headerRight: { width: 44 },
  contentContainer: { padding: 24 },
  balanceCard: { alignItems: 'center', paddingVertical: 28, marginBottom: 24 },
  balanceLabel: { fontSize: 14, marginBottom: 4 },
  balanceValue: { fontSize: 34, fontWeight: '800', marginBottom: 8 },
  activeBadge: { marginTop: 4 },
  section: { marginBottom: 26 },
  sectionTitle: { fontSize: 17, fontWeight: '700', marginBottom: 16 },
  amountCard: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 24, paddingVertical: 18 },
  currencyPrefix: { fontSize: 28, fontWeight: '800', marginRight: 8 },
  amountInput: { flex: 1, fontSize: 28, fontWeight: '800', padding: 0 },
  amountHint: { fontSize: 12, marginTop: 8, marginLeft: 4 },
  quickAmountGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  quickAmountButton: {
    width: '31%',
    paddingVertical: 18,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    marginBottom: 8,
  },
  quickAmountText: { fontSize: 16, fontWeight: '600' },
  paymentCard: { padding: 0 },
  paymentMethod: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  paymentMethodDisabled: { opacity: 0.5 },
  paymentMethodLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  radioButton: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    marginRight: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioButtonInner: { width: 14, height: 14, borderRadius: 7 },
  paymentIcon: { fontSize: 26, marginRight: 8 },
  paymentName: { fontSize: 16, fontWeight: '500' },
  paymentDivider: { height: 1, marginLeft: 64 },
  summaryCard: { marginBottom: 24, padding: 16 },
  summaryTitle: { fontSize: 17, fontWeight: '700', marginBottom: 16 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  summaryLabel: { fontSize: 14 },
  summaryValue: { fontSize: 14, fontWeight: '500' },
  summaryDivider: { height: 1, marginVertical: 8 },
  summaryTotalLabel: { fontSize: 17, fontWeight: '800' },
  summaryTotalValue: { fontSize: 17, fontWeight: '800' },
  topUpButton: { marginBottom: 24 },
  infoCard: { flexDirection: 'row', padding: 16 },
  infoIcon: { fontSize: 26, marginRight: 8 },
  infoTextContainer: { flex: 1 },
  infoTitle: { fontSize: 15, fontWeight: '700', marginBottom: 4 },
  infoText: { fontSize: 12, lineHeight: 18 },
});
