/**
 * MARKIR - Penagihan Screen (NFC Read)
 * Admin: scan NFC tag and process parking payment
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { addTransaction, setLoading } from '../../redux/slices/transactionSlice';
import { useParkingPaymentMutation } from '../../hooks/mutations/useParkingPaymentMutation';
import type { ParkingPaymentStatus } from '../../services/parkingService';
import { useHaptics } from '../../hooks/useHaptics';
import { useAppConfig } from '../../hooks/queries/useAppConfigQuery';
import NFCService from '../../utils/nfcService';
import { useTheme } from '../../theme/ThemeContext';
import { ClayCard } from '../../components/ui/ClayCard';
import { ClayButton } from '../../components/ui/ClayButton';

interface PenagihanResult {
  nfcUid: string;
  amount: number;
  status: ParkingPaymentStatus;
  balance: number;
  message?: string;
}

export const PenagihanScreen = ({ navigation }: any) => {
  const { t } = useTranslation();
  const { tokens } = useTheme();
  const { colors, spacing, typography, radius } = tokens;

  const dispatch = useAppDispatch();
  const { loading } = useAppSelector((state) => state.transaction);
  const { user } = useAppSelector((state) => state.auth);
  const parkingPayment = useParkingPaymentMutation();
  const { triggerSuccess, triggerError } = useHaptics();
  const { config } = useAppConfig();
  const parkingTariff = config.parking_tariff;
  const [nfcReady, setNfcReady] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [tagData, setTagData] = useState<PenagihanResult | null>(null);
  const [pulseAnim] = useState(new Animated.Value(1));

  useEffect(() => {
    checkNFCSupport();
    startPulseAnimation();
  }, []);

  const startPulseAnimation = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  const checkNFCSupport = async () => {
    try {
      await NFCService.init();
      const supported = await NFCService.isSupported();
      if (!supported) {
        Alert.alert(
          t('admin.penagihan.nfcUnavailable'),
          t('admin.penagihan.nfcUnavailableMsg'),
          [{ text: t('common.confirm') }]
        );
      }
      setNfcReady(true);
    } catch (error) {
      console.error('NFC init error:', error);
      setNfcReady(true);
    }
  };

  const handleScanNFC = async () => {
    if (!user?.id) {
      Alert.alert(
        t('admin.penagihan.invalidSession'),
        t('admin.penagihan.invalidSessionMsg')
      );
      return;
    }

    setScanning(true);
    setTagData(null);

    try {
      dispatch(setLoading(true));

      let tagId = '';

      if (nfcReady) {
        try {
          const result = await NFCService.readTag();
          tagId = result.id;
        } catch (nfcError) {
          console.error('NFC read failed:', nfcError);
          Alert.alert(
            t('admin.penagihan.nfcReadFailed'),
            nfcError instanceof Error ? nfcError.message : t('admin.penagihan.nfcReadFailedMsg')
          );
          return;
        }
      } else {
        Alert.alert(
          t('admin.penagihan.nfcNotReady'),
          t('admin.penagihan.nfcNotReadyMsg')
        );
        return;
      }

      const paymentResult = await parkingPayment.mutateAsync({
        nfcUid: tagId,
        tariff: parkingTariff,
        petugasId: user.id,
      });

      if (!paymentResult.success) {
        void triggerError();
        Alert.alert(
          paymentResult.message?.toLowerCase().includes('terdaftar')
            ? t('admin.penagihan.tagNotRegistered')
            : t('admin.penagihan.transactionFailed'),
          paymentResult.message ?? t('admin.penagihan.transactionFailedMsg')
        );
        return;
      }

      const resultData: PenagihanResult = {
        nfcUid: tagId,
        amount: parkingTariff,
        status: paymentResult.status,
        balance: paymentResult.balance,
        message: paymentResult.message,
      };

      setTagData(resultData);

      dispatch(
        addTransaction({
          id: `TRX${Date.now()}`,
          userId: user.id,
          vehicleId: tagId,
          locationId: 'MARKIR',
          type: 'parking',
          amount: parkingTariff,
          status: paymentResult.status === 'LUNAS' ? 'completed' : 'failed',
          paymentMethod: 'E_WALLET',
          createdAt: new Date().toISOString(),
        })
      );

      const feeFormatted = parkingTariff.toLocaleString('id-ID');
      const balanceFormatted = paymentResult.balance.toLocaleString('id-ID');
      const extraMessage = paymentResult.message ? `\n\n${paymentResult.message}` : '';

      if (paymentResult.status === 'LUNAS') {
        void triggerSuccess();
        Alert.alert(
          t('admin.penagihan.paymentSuccess'),
          t('admin.penagihan.paymentSuccessBody', {
            tag: tagId,
            fee: feeFormatted,
            balance: balanceFormatted,
            message: extraMessage,
          })
        );
      } else {
        void triggerError();
        Alert.alert(
          t('admin.penagihan.insufficientBalance'),
          t('admin.penagihan.insufficientBalanceBody', {
            tag: tagId,
            fee: feeFormatted,
            balance: balanceFormatted,
            message: extraMessage,
          })
        );
      }
    } catch (error: unknown) {
      void triggerError();
      const message =
        error instanceof Error ? error.message : t('admin.penagihan.scanError');
      Alert.alert(t('common.error'), message);
    } finally {
      dispatch(setLoading(false));
      setScanning(false);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.surface }]} edges={['top']}>
      <LinearGradient
        colors={[colors.marineBlue, colors.primaryDark]}
        style={[styles.header, tokens.shadows.card]}
      >
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={[styles.backIcon, { color: colors.white }]}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={[styles.headerTitle, { color: colors.white }]}>
            {t('admin.penagihan.title')}
          </Text>
          <Text style={[styles.headerSubtitle, { color: 'rgba(255, 255, 255, 0.8)' }]}>
            {t('admin.penagihan.subtitle')}
          </Text>
        </View>
      </LinearGradient>

      <ScrollView
        style={styles.content}
        contentContainerStyle={[styles.contentContainer, { padding: spacing.screenPadding }]}
      >
        <ClayCard style={styles.scanCard}>
          <View style={styles.scanIconContainer}>
            <Animated.View
              style={[
                styles.scanIconOuter,
                {
                  transform: [{ scale: pulseAnim }],
                  backgroundColor: colors.surfaceContainerLow,
                },
              ]}
            >
              <View
                style={[
                  styles.scanIconInner,
                  {
                    backgroundColor: colors.card,
                    borderColor: colors.marineBlue,
                  },
                ]}
              >
                <Text style={styles.nfcIcon}>📱</Text>
              </View>
            </Animated.View>
          </View>

          <Text style={[styles.scanTitle, { color: colors.onSurface, fontSize: typography.title.fontSize }]}>
            {scanning ? t('admin.penagihan.waiting') : t('admin.penagihan.ready')}
          </Text>
          <Text
            style={[
              styles.scanSubtitle,
              { color: colors.onSurfaceVariant, fontSize: typography.caption.fontSize },
            ]}
          >
            {scanning ? t('admin.penagihan.waitingHint') : t('admin.penagihan.readyHint')}
          </Text>

          <ClayButton
            label={`🔍 ${t('admin.penagihan.scanButton')}`}
            onPress={handleScanNFC}
            loading={scanning || loading}
            disabled={scanning || loading}
            variant="primary"
            style={styles.scanButton}
          />

          {nfcReady && (
            <View
              style={[
                styles.statusBadge,
                { backgroundColor: colors.surfaceContainerLow },
              ]}
            >
              <View style={[styles.statusDot, { backgroundColor: colors.success }]} />
              <Text style={[styles.statusText, { color: colors.marineBlue }]}>
                {t('admin.penagihan.nfcReady')}
              </Text>
            </View>
          )}
        </ClayCard>

        {tagData && (
          <ClayCard style={styles.resultCard}>
            <View style={styles.resultHeader}>
              <View style={[styles.successBadge, { backgroundColor: colors.success }]}>
                <Text style={[styles.successIcon, { color: colors.white }]}>✓</Text>
              </View>
              <Text
                style={[
                  styles.resultTitle,
                  { color: colors.onSurface, fontSize: typography.title.fontSize },
                ]}
              >
                {tagData.status === 'LUNAS'
                  ? t('admin.penagihan.paymentSuccess')
                  : t('admin.penagihan.insufficientBalance')}
              </Text>
            </View>

            <View style={[styles.resultDivider, { backgroundColor: colors.outlineVariant }]} />

            <View style={styles.resultRow}>
              <Text style={[styles.resultLabel, { color: colors.onSurfaceVariant }]}>
                {t('admin.penagihan.nfcTag')}
              </Text>
              <Text style={[styles.resultValue, { color: colors.onSurface }]}>{tagData.nfcUid}</Text>
            </View>

            <View style={styles.resultRow}>
              <Text style={[styles.resultLabel, { color: colors.onSurfaceVariant }]}>
                {t('admin.penagihan.parkingFee')}
              </Text>
              <Text style={[styles.resultAmount, { color: colors.marineBlue }]}>
                Rp {tagData.amount.toLocaleString('id-ID')}
              </Text>
            </View>

            <View style={styles.resultRow}>
              <Text style={[styles.resultLabel, { color: colors.onSurfaceVariant }]}>
                {t('admin.penagihan.balance')}
              </Text>
              <Text style={[styles.resultValue, { color: colors.onSurface }]}>
                Rp {tagData.balance.toLocaleString('id-ID')}
              </Text>
            </View>

            <View style={styles.resultRow}>
              <Text style={[styles.resultLabel, { color: colors.onSurfaceVariant }]}>
                {t('admin.penagihan.status')}
              </Text>
              <View
                style={[
                  styles.statusPill,
                  { backgroundColor: colors.surfaceContainerLow },
                ]}
              >
                <Text style={[styles.statusPillText, { color: colors.marineBlue }]}>
                  {tagData.status}
                </Text>
              </View>
            </View>
          </ClayCard>
        )}

        <ClayCard style={styles.instructionsCard}>
          <Text
            style={[
              styles.instructionsTitle,
              { color: colors.onSurface, fontSize: typography.title.fontSize },
            ]}
          >
            📖 {t('admin.penagihan.instructions')}
          </Text>
          {[t('admin.penagihan.step1'), t('admin.penagihan.step2'), t('admin.penagihan.step3')].map(
            (step, index) => (
              <View key={index} style={styles.instructionItem}>
                <View
                  style={[
                    styles.instructionNumber,
                    { backgroundColor: colors.marineBlue, borderRadius: radius.full },
                  ]}
                >
                  <Text style={[styles.instructionNumberText, { color: colors.white }]}>
                    {index + 1}
                  </Text>
                </View>
                <Text
                  style={[
                    styles.instructionText,
                    { color: colors.onSurfaceVariant, fontSize: typography.caption.fontSize },
                  ]}
                >
                  {step}
                </Text>
              </View>
            )
          )}
        </ClayCard>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  backIcon: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  headerSubtitle: {
    fontSize: 13,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 32,
  },
  scanCard: {
    padding: 28,
    alignItems: 'center',
    marginBottom: 20,
  },
  scanIconContainer: {
    marginBottom: 20,
  },
  scanIconOuter: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scanIconInner: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
  },
  nfcIcon: {
    fontSize: 48,
  },
  scanTitle: {
    fontWeight: 'bold',
    marginBottom: 6,
  },
  scanSubtitle: {
    textAlign: 'center',
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  scanButton: {
    width: '100%',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 16,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  resultCard: {
    padding: 24,
    marginBottom: 20,
  },
  resultHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  successBadge: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  successIcon: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  resultTitle: {
    fontWeight: 'bold',
  },
  resultDivider: {
    height: 1,
    marginBottom: 16,
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  resultLabel: {
    fontSize: 14,
    flex: 1,
  },
  resultValue: {
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
    textAlign: 'right',
  },
  resultAmount: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  statusPill: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusPillText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  instructionsCard: {
    padding: 24,
  },
  instructionsTitle: {
    fontWeight: 'bold',
    marginBottom: 16,
  },
  instructionItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  instructionNumber: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  instructionNumberText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  instructionText: {
    flex: 1,
    lineHeight: 20,
  },
});
