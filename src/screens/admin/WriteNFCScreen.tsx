/**
 * MARKIR - Write NFC Screen (Admin Only)
 * Allows admin to register vehicles by writing UID + data to NFC Tag
 * @author Valdo Muhammad
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  ActivityIndicator,
  Vibration,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import NfcManager, { NfcTech, Ndef } from 'react-native-nfc-manager';
import { useTheme } from '../../theme/ThemeContext';
import { ScreenHeader } from '../../components/ui/ScreenHeader';
import { ClayCard } from '../../components/ui/ClayCard';
import { ClayInput } from '../../components/ui/ClayInput';
import { ClayButton } from '../../components/ui/ClayButton';

export const WriteNFCScreen = ({ navigation }: any) => {
  const { t } = useTranslation();
  const { tokens } = useTheme();
  const { colors, spacing, typography, radius } = tokens;

  const [isNFCSupported, setIsNFCSupported] = useState<boolean | null>(null);
  const [isWriting, setIsWriting] = useState(false);

  // Form data
  const [plateNumber, setPlateNumber] = useState('');
  const [vehicleBrand, setVehicleBrand] = useState('');
  const [vehicleModel, setVehicleModel] = useState('');
  const [vehicleColor, setVehicleColor] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [ownerPhone, setOwnerPhone] = useState('');

  useEffect(() => {
    checkNFCSupport();
    return () => {
      NfcManager.cancelTechnologyRequest().catch(() => {});
    };
  }, []);

  const checkNFCSupport = async () => {
    try {
      const supported = await NfcManager.isSupported();
      setIsNFCSupported(supported);

      if (supported) {
        await NfcManager.start();
        console.log('✅ NFC Manager initialized');
      }
    } catch (error) {
      console.error('❌ NFC init error:', error);
      setIsNFCSupported(false);
    }
  };

  const resetForm = () => {
    setPlateNumber('');
    setVehicleBrand('');
    setVehicleModel('');
    setVehicleColor('');
    setOwnerName('');
    setOwnerPhone('');
  };

  const validateForm = () => {
    if (!plateNumber.trim()) {
      Alert.alert(t('admin.writeNfc.validationError'), t('admin.writeNfc.plateRequired'));
      return false;
    }
    if (!vehicleBrand.trim()) {
      Alert.alert(t('admin.writeNfc.validationError'), t('admin.writeNfc.brandRequired'));
      return false;
    }
    if (!ownerName.trim()) {
      Alert.alert(t('admin.writeNfc.validationError'), t('admin.writeNfc.ownerRequired'));
      return false;
    }
    return true;
  };

  const writeNFCTag = async () => {
    if (!validateForm()) return;
    if (!isNFCSupported) {
      Alert.alert(t('admin.writeNfc.nfcError'), t('admin.writeNfc.nfcNotSupported'));
      return;
    }

    try {
      setIsWriting(true);
      Vibration.vibrate(50);

      await NfcManager.requestTechnology(NfcTech.Ndef);
      console.log('🔹 NFC Technology requested');

      const vehicleData = {
        plateNumber: plateNumber.trim().toUpperCase(),
        brand: vehicleBrand.trim(),
        model: vehicleModel.trim(),
        color: vehicleColor.trim(),
        ownerName: ownerName.trim(),
        ownerPhone: ownerPhone.trim(),
        registeredAt: new Date().toISOString(),
        registeredBy: 'ADMIN',
      };

      const jsonString = JSON.stringify(vehicleData);

      const bytes = Ndef.encodeMessage([Ndef.textRecord(jsonString)]);

      if (!bytes) {
        throw new Error('Failed to encode NDEF message');
      }

      await NfcManager.ndefHandler.writeNdefMessage(bytes);
      console.log('✅ NFC data written successfully');

      const tag = await NfcManager.getTag();
      const tagUID = tag?.id || 'UNKNOWN';

      Vibration.vibrate([0, 100, 50, 100]);

      Alert.alert(
        `✅ ${t('admin.writeNfc.regSuccess')}`,
        t('admin.writeNfc.regSuccessBody', { plate: vehicleData.plateNumber, uid: tagUID }),
        [{ text: 'OK', onPress: resetForm }]
      );
    } catch (error: any) {
      console.error('❌ Write NFC error:', error);

      if (error.toString().includes('cancelled')) {
        Alert.alert(t('admin.writeNfc.cancelled'), t('admin.writeNfc.cancelledMsg'));
      } else if (error.toString().includes('read only')) {
        Alert.alert(t('common.error'), t('admin.writeNfc.readOnly'));
      } else {
        Alert.alert(t('common.error'), t('admin.writeNfc.writeFailed'));
      }
    } finally {
      setIsWriting(false);
      NfcManager.cancelTechnologyRequest().catch(() => {});
    }
  };

  const simulateWriteNFC = () => {
    if (!validateForm()) return;

    Alert.alert(t('admin.writeNfc.simulateTitle'), t('admin.writeNfc.simulateMessage'), [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('admin.writeNfc.simulate'),
        onPress: async () => {
          setIsWriting(true);
          await new Promise((resolve) => setTimeout(resolve, 2000));

          const vehicleData = {
            plateNumber: plateNumber.trim().toUpperCase(),
            brand: vehicleBrand.trim(),
            model: vehicleModel.trim(),
            color: vehicleColor.trim(),
            ownerName: ownerName.trim(),
            ownerPhone: ownerPhone.trim(),
          };

          Alert.alert(
            `✅ ${t('admin.writeNfc.simulateSuccess')}`,
            t('admin.writeNfc.regSuccessBody', {
              plate: vehicleData.plateNumber,
              uid: `SIMULATED_${Date.now()}`,
            }),
            [{ text: 'OK', onPress: resetForm }]
          );

          setIsWriting(false);
        },
      },
    ]);
  };

  if (isNFCSupported === null) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.surface }]}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primaryContainer} />
          <Text style={[styles.loadingText, { color: colors.onSurfaceVariant }]}>
            {t('admin.writeNfc.checking')}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.surface }]} edges={['top']}>
      <ScreenHeader
        title={t('admin.writeNfc.title')}
        onBack={() => navigation.goBack()}
        showMascot
      />

      <ScrollView
        contentContainerStyle={[styles.content, { padding: spacing.screenPadding }]}
        showsVerticalScrollIndicator={false}
      >
        <ClayCard
          style={[
            styles.statusCard,
            {
              backgroundColor: isNFCSupported ? colors.surfaceContainerLow : `${colors.error}18`,
            },
          ]}
        >
          <Ionicons
            name={isNFCSupported ? 'checkmark-circle' : 'close-circle'}
            size={32}
            color={isNFCSupported ? colors.success : colors.error}
          />
          <Text
            style={[
              styles.statusTitle,
              { color: colors.onSurface, fontSize: typography.title.fontSize },
            ]}
          >
            {isNFCSupported ? t('admin.writeNfc.nfcReady') : t('admin.writeNfc.nfcNotActive')}
          </Text>
          <Text style={[styles.statusText, { color: colors.onSurfaceVariant }]}>
            {isNFCSupported ? t('admin.writeNfc.readyDesc') : t('admin.writeNfc.notActiveDesc')}
          </Text>
        </ClayCard>

        <View style={styles.formContainer}>
          <Text
            style={[
              styles.formTitle,
              { color: colors.onSurface, fontSize: typography.title.fontSize },
            ]}
          >
            {t('admin.writeNfc.vehicleData')}
          </Text>

          <Text style={[styles.inputLabel, { color: colors.onSurface, fontSize: typography.caption.fontSize }]}>
            {t('admin.writeNfc.plateNumber')} *
          </Text>
          <ClayInput
            icon="car-outline"
            placeholder="B 1234 ABC"
            value={plateNumber}
            onChangeText={setPlateNumber}
            autoCapitalize="characters"
            maxLength={15}
          />

          <Text style={[styles.inputLabel, { color: colors.onSurface, fontSize: typography.caption.fontSize }]}>
            {t('admin.writeNfc.brand')} *
          </Text>
          <ClayInput
            icon="construct-outline"
            placeholder="Honda"
            value={vehicleBrand}
            onChangeText={setVehicleBrand}
          />

          <Text style={[styles.inputLabel, { color: colors.onSurface, fontSize: typography.caption.fontSize }]}>
            {t('admin.writeNfc.model')}
          </Text>
          <ClayInput
            icon="bicycle-outline"
            placeholder="Beat"
            value={vehicleModel}
            onChangeText={setVehicleModel}
          />

          <Text style={[styles.inputLabel, { color: colors.onSurface, fontSize: typography.caption.fontSize }]}>
            {t('admin.writeNfc.color')}
          </Text>
          <ClayInput
            icon="color-palette-outline"
            placeholder="Hitam"
            value={vehicleColor}
            onChangeText={setVehicleColor}
          />

          <Text
            style={[
              styles.formTitle,
              { color: colors.onSurface, fontSize: typography.title.fontSize, marginTop: spacing.sm },
            ]}
          >
            {t('admin.writeNfc.ownerData')}
          </Text>

          <Text style={[styles.inputLabel, { color: colors.onSurface, fontSize: typography.caption.fontSize }]}>
            {t('admin.writeNfc.ownerName')} *
          </Text>
          <ClayInput
            icon="person-outline"
            placeholder="John Doe"
            value={ownerName}
            onChangeText={setOwnerName}
          />

          <Text style={[styles.inputLabel, { color: colors.onSurface, fontSize: typography.caption.fontSize }]}>
            {t('admin.writeNfc.ownerPhone')}
          </Text>
          <ClayInput
            icon="call-outline"
            placeholder="08123456789"
            value={ownerPhone}
            onChangeText={setOwnerPhone}
            keyboardType="phone-pad"
            maxLength={15}
          />
        </View>

        <View style={styles.actionContainer}>
          {isNFCSupported ? (
            <ClayButton
              label={isWriting ? t('admin.writeNfc.writing') : t('admin.writeNfc.writeButton')}
              onPress={writeNFCTag}
              variant="primary"
              loading={isWriting}
              disabled={isWriting}
            />
          ) : null}

          <ClayButton
            label={t('admin.writeNfc.simulate')}
            onPress={simulateWriteNFC}
            variant="outline"
            disabled={isWriting}
          />
        </View>

        <ClayCard
          style={[
            styles.infoBox,
            {
              backgroundColor: `${colors.primaryContainer}14`,
              borderLeftColor: colors.primaryContainer,
              borderRadius: radius.lg,
            },
          ]}
          elevated={false}
        >
          <Ionicons name="information-circle" size={24} color={colors.primaryContainer} />
          <Text style={[styles.infoText, { color: colors.onSurface }]}>{t('admin.writeNfc.info')}</Text>
        </ClayCard>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
  },
  content: {
    paddingBottom: 32,
  },
  statusCard: {
    padding: 20,
    alignItems: 'center',
    marginBottom: 24,
  },
  statusTitle: {
    fontWeight: '700',
    marginTop: 12,
  },
  statusText: {
    fontSize: 14,
    marginTop: 4,
    textAlign: 'center',
  },
  formContainer: {
    marginBottom: 8,
  },
  formTitle: {
    fontWeight: '700',
    marginBottom: 8,
  },
  inputLabel: {
    fontWeight: '600',
    marginBottom: 8,
  },
  actionContainer: {
    gap: 12,
    marginBottom: 24,
  },
  infoBox: {
    flexDirection: 'row',
    padding: 16,
    borderLeftWidth: 4,
    alignItems: 'flex-start',
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    marginLeft: 12,
  },
});
