/**
 * MARKIR - NFC Payment Screen (REAL NFC FUNCTIONALITY)
 * @author Valdo Muhammad
 * Fitur: Scan NFC tag untuk pembayaran parkir otomatis
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Alert,
  ActivityIndicator,
  Animated,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import NfcManager, { NfcTech } from 'react-native-nfc-manager';
import { useAppSelector, useAppDispatch } from '../../redux/hooks';
import { addTransaction } from '../../redux/slices/transactionSlice';
import { updateUserBalance } from '../../redux/slices/authSlice_api';
import { useParkingPaymentMutation } from '../../hooks/mutations/useParkingPaymentMutation';
import { useHaptics } from '../../hooks/useHaptics';
import { useAppConfig } from '../../hooks/queries/useAppConfigQuery';
import { useTheme } from '../../theme/ThemeContext';
import { ClayCard } from '../../components/ui/ClayCard';
import { ClayButton } from '../../components/ui/ClayButton';
import { MascotConeFAB } from '../../components/neo3d/MascotConeFAB';

export const NFCPaymentScreen = ({ navigation }: any) => {
  const { t } = useTranslation();
  const { tokens, isDark } = useTheme();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const { balance } = useAppSelector((state) => state.user);
  const parkingPayment = useParkingPaymentMutation();
  const { triggerSuccess, triggerError } = useHaptics();
  const { config } = useAppConfig();
  const parkingTariff = config.parking_tariff;
  const [isNFCSupported, setIsNFCSupported] = useState<boolean | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanAnimation] = useState(new Animated.Value(1));
  const [lastTransaction, setLastTransaction] = useState<any>(null);

  useEffect(() => {
    checkNFCSupport();
    return () => {
      NfcManager.cancelTechnologyRequest().catch(() => {});
    };
  }, []);

  useEffect(() => {
    if (isScanning) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(scanAnimation, {
            toValue: 1.2,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(scanAnimation, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      scanAnimation.setValue(1);
    }
  }, [isScanning]);

  const checkNFCSupport = async () => {
    try {
      const supported = await NfcManager.isSupported();
      setIsNFCSupported(supported);
      
      if (supported) {
        await NfcManager.start();
      } else if (Platform.OS === 'web') {
        // Web fallback: simulate NFC support
        setIsNFCSupported(true);
      }
    } catch (error) {
      console.error('NFC Check Error:', error);
      setIsNFCSupported(false);
    }
  };

  const enableNFC = async () => {
    if (Platform.OS === 'android') {
      Alert.alert(t('nfc.enableTitle'), t('nfc.enableMessage'), [
        { text: t('common.cancel'), style: 'cancel' },
        {
          text: t('nfc.openSettings'),
          onPress: () => {
            Alert.alert(t('common.appName'), t('nfc.settingsHint'));
          },
        },
      ]);
    } else {
      Alert.alert(t('nfc.title'), t('nfc.notSupportedMessage'));
    }
  };

  const startNFCScan = async () => {
    if (!isNFCSupported) {
      Alert.alert(t('nfc.notSupported'), t('nfc.notSupportedMessage'));
      return;
    }

    setIsScanning(true);

    try {
      // Request NFC technology
      await NfcManager.requestTechnology(NfcTech.Ndef);

      // Read NFC tag
      const tag = await NfcManager.getTag();
      
      if (tag) {
        await processNFCPayment(tag);
      }
    } catch (error: any) {
      console.log('NFC Scan Error:', error);
      
      if (error.toString().includes('cancelled')) {
        Alert.alert(t('nfc.scanCancelled'), t('nfc.scanCancelledMessage'));
      } else {
        Alert.alert(t('common.error'), t('nfc.readError'));
      }
    } finally {
      setIsScanning(false);
      NfcManager.cancelTechnologyRequest().catch(() => {});
    }
  };

  const processNFCPayment = async (tag: { id?: string }) => {
    try {
      const nfcUid = tag.id;

      if (!nfcUid) {
        Alert.alert(t('nfc.invalidTag'), t('nfc.invalidTagMessage'));
        return;
      }

      if (!user?.id) {
        Alert.alert(t('nfc.invalidSession'), t('nfc.invalidSessionMessage'));
        return;
      }

      const paymentResult = await parkingPayment.mutateAsync({
        nfcUid,
        tariff: parkingTariff,
        petugasId: user.id,
        optimisticUserId: user.id,
      });

      if (!paymentResult.success) {
        void triggerError();
        Alert.alert(
          paymentResult.message?.toLowerCase().includes('terdaftar')
            ? t('nfc.unregisteredTag')
            : t('nfc.transactionFailed'),
          paymentResult.message ?? t('nfc.transactionFailed')
        );
        return;
      }

      if (paymentResult.status === 'LUNAS') {
        dispatch(updateUserBalance(paymentResult.balance));
      }

      const localTransaction = {
        id: `TRX${Date.now()}`,
        userId: user.id,
        vehicleId: nfcUid,
        locationId: 'MARKIR',
        type: 'parking' as const,
        amount: parkingTariff,
        status: paymentResult.status === 'LUNAS' ? ('completed' as const) : ('failed' as const),
        paymentMethod: 'NFC',
        createdAt: new Date().toISOString(),
        description: `${paymentResult.status} - Parkir MARKIR`,
        location: 'Parkir MARKIR',
      };

      dispatch(addTransaction(localTransaction));
      setLastTransaction(localTransaction);

      if (paymentResult.status === 'LUNAS') {
        void triggerSuccess();
        Alert.alert(
          t('nfc.paymentSuccess'),
          `${t('history.statusLunas')}\n\n${t('nfc.fee')} ${t('common.currency')} ${parkingTariff.toLocaleString('id-ID')}\n${t('nfc.yourBalance')}: ${t('common.currency')} ${paymentResult.balance.toLocaleString('id-ID')}${paymentResult.message ? `\n\n${paymentResult.message}` : ''}`,
          [{ text: 'OK', onPress: () => navigation.goBack() }]
        );
      } else {
        void triggerError();
        Alert.alert(
          t('nfc.insufficientBalance'),
          `${t('history.statusTertunggak')}\n\n${t('nfc.yourBalance')}: ${t('common.currency')} ${paymentResult.balance.toLocaleString('id-ID')}\n${t('nfc.fee')} ${t('common.currency')} ${parkingTariff.toLocaleString('id-ID')}${paymentResult.message ? `\n\n${paymentResult.message}` : ''}`,
          [
            { text: t('common.cancel'), style: 'cancel' },
            { text: t('nfc.topUp'), onPress: () => navigation.navigate('TopUp') },
          ]
        );
      }
    } catch (error: unknown) {
      void triggerError();
      const errorMessage =
        error instanceof Error ? error.message : t('nfc.paymentFailed');
      Alert.alert(t('nfc.paymentFailed'), errorMessage);
    }
  };

  const simulateNFCPayment = () => {
    Alert.alert(t('nfc.simulateTitle'), t('nfc.simulateMessage'), [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('nfc.simulateAction'),
        onPress: async () => {
          setIsScanning(true);
          await new Promise((resolve) => setTimeout(resolve, 2000));
          await processNFCPayment({ id: 'SIMULATED_TAG' });
          setIsScanning(false);
        },
      },
    ]);
  };

  if (isNFCSupported === null) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: tokens.colors.background }]}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={tokens.colors.primaryContainer} />
          <Text style={[styles.loadingText, { color: tokens.colors.onSurfaceVariant }]}>
            {t('nfc.checking')}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: tokens.colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor={tokens.colors.surface} />

      <View style={[styles.header, { backgroundColor: tokens.colors.surface, borderBottomColor: tokens.colors.outlineVariant }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={tokens.colors.onSurface} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: tokens.colors.onSurface }]}>{t('nfc.title')}</Text>
        <MascotConeFAB size={36} />
      </View>

      <View style={styles.content}>
        <ClayCard
          style={[
            styles.statusCard,
            { borderColor: isNFCSupported ? tokens.colors.success : tokens.colors.error },
          ]}
        >
          <Ionicons
            name={isNFCSupported ? 'checkmark-circle' : 'close-circle'}
            size={40}
            color={isNFCSupported ? tokens.colors.success : tokens.colors.error}
          />
          <Text style={[styles.statusTitle, { color: tokens.colors.onSurface }]}>
            {isNFCSupported ? t('nfc.ready') : t('nfc.notActive')}
          </Text>
          <Text style={[styles.statusText, { color: tokens.colors.onSurfaceVariant }]}>
            {isNFCSupported ? t('nfc.readyDesc') : t('nfc.notActiveDesc')}
          </Text>
          {!isNFCSupported && (
            <ClayButton label={t('nfc.enableNfc')} onPress={enableNFC} variant="primary" style={styles.enableBtn} />
          )}
        </ClayCard>

        <ClayCard style={[styles.balanceCard, { backgroundColor: tokens.colors.primaryContainer }]}>
          <Text style={[styles.balanceLabel, { color: tokens.colors.onPrimaryContainer }]}>
            {t('nfc.yourBalance')}
          </Text>
          <Text style={[styles.balanceAmount, { color: tokens.colors.onPrimary }]}>
            {t('common.currency')} {(balance || 0).toLocaleString('id-ID')}
          </Text>
        </ClayCard>

        <Animated.View style={{ transform: [{ scale: scanAnimation }] }}>
          <TouchableOpacity
            style={[
              styles.scanButton,
              tokens.shadows.clayButton,
              {
                backgroundColor: isScanning ? tokens.colors.primaryDark : tokens.colors.accentOrange,
              },
            ]}
            onPress={startNFCScan}
            disabled={isScanning || !isNFCSupported}
          >
            {isScanning ? (
              <>
                <ActivityIndicator size="large" color={tokens.colors.white} />
                <Text style={[styles.scanButtonText, { color: tokens.colors.white }]}>
                  {t('nfc.waitingTag')}
                </Text>
                <Text style={[styles.scanButtonSubtext, { color: 'rgba(255,255,255,0.85)' }]}>
                  {t('nfc.waitingTagSub')}
                </Text>
              </>
            ) : (
              <>
                <Ionicons name="scan" size={64} color={tokens.colors.white} />
                <Text style={[styles.scanButtonText, { color: tokens.colors.white }]}>
                  {t('nfc.tapToScan')}
                </Text>
                <Text style={[styles.scanButtonSubtext, { color: 'rgba(255,255,255,0.85)' }]}>
                  {t('nfc.tapToScanSub')}
                </Text>
              </>
            )}
          </TouchableOpacity>
        </Animated.View>

        <TouchableOpacity
          style={[styles.simulateButton, { backgroundColor: tokens.colors.surface, borderColor: tokens.colors.primaryContainer }]}
          onPress={simulateNFCPayment}
        >
          <Ionicons name="play-circle-outline" size={20} color={tokens.colors.primaryContainer} />
          <Text style={[styles.simulateButtonText, { color: tokens.colors.primaryContainer }]}>
            {t('nfc.simulate')}
          </Text>
        </TouchableOpacity>

        {lastTransaction && (
          <ClayCard style={styles.lastTransactionCard}>
            <Text style={[styles.lastTransactionTitle, { color: tokens.colors.onSurface }]}>
              {t('nfc.lastTransaction')}
            </Text>
            <View style={styles.transactionRow}>
              <Text style={[styles.transactionLabel, { color: tokens.colors.onSurfaceVariant }]}>
                {t('nfc.location')}
              </Text>
              <Text style={[styles.transactionValue, { color: tokens.colors.onSurface }]}>
                {lastTransaction.location}
              </Text>
            </View>
            <View style={styles.transactionRow}>
              <Text style={[styles.transactionLabel, { color: tokens.colors.onSurfaceVariant }]}>
                {t('nfc.fee')}
              </Text>
              <Text style={[styles.transactionValue, { color: tokens.colors.onSurface }]}>
                {t('common.currency')} {lastTransaction.amount.toLocaleString('id-ID')}
              </Text>
            </View>
            <View style={styles.transactionRow}>
              <Text style={[styles.transactionLabel, { color: tokens.colors.onSurfaceVariant }]}>
                {t('nfc.status')}
              </Text>
              <Text style={[styles.transactionValue, { color: tokens.colors.success }]}>
                {lastTransaction.status}
              </Text>
            </View>
          </ClayCard>
        )}

        <View
          style={[
            styles.infoCard,
            {
              backgroundColor: tokens.colors.surfaceContainerLow,
              borderLeftColor: tokens.colors.marineBlue,
            },
          ]}
        >
          <Ionicons name="information-circle-outline" size={20} color={tokens.colors.marineBlue} />
          <Text style={[styles.infoText, { color: tokens.colors.onSurface }]}>{t('nfc.info')}</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: { marginTop: 16, fontSize: 16 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  backButton: { padding: 8 },
  headerTitle: { fontSize: 18, fontWeight: '700' },
  content: { flex: 1, padding: 20 },
  statusCard: {
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 2,
    padding: 20,
  },
  statusTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 12,
    marginBottom: 8,
  },
  statusText: { fontSize: 14, textAlign: 'center', lineHeight: 20 },
  enableBtn: { marginTop: 16, alignSelf: 'stretch' },
  balanceCard: { marginBottom: 24, padding: 20 },
  balanceLabel: { fontSize: 14, marginBottom: 4 },
  balanceAmount: { fontSize: 28, fontWeight: '700' },
  scanButton: {
    padding: 40,
    borderRadius: 24,
    alignItems: 'center',
    marginBottom: 16,
  },
  scanButtonText: { fontSize: 20, fontWeight: '700', marginTop: 16 },
  scanButtonSubtext: { fontSize: 14, marginTop: 8 },
  simulateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
  },
  simulateButtonText: { fontSize: 15, fontWeight: '600', marginLeft: 8 },
  lastTransactionCard: { marginBottom: 20, padding: 16 },
  lastTransactionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 12 },
  transactionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  transactionLabel: { fontSize: 14 },
  transactionValue: { fontSize: 14, fontWeight: '600' },
  infoCard: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
  },
  infoText: { flex: 1, marginLeft: 12, fontSize: 13, lineHeight: 20 },
});
