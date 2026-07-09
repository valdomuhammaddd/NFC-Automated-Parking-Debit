/**
 * MARKIR - Registrasi Motor Screen (NFC Write)
 * Admin: register motorcycle and write data to NFC tag
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { setLoading } from '../../redux/slices/transactionSlice';
import { registerMotorcycle } from '../../services/motorcycleService';
import NFCService from '../../utils/nfcService';
import { useTheme } from '../../theme/ThemeContext';
import { ClayCard } from '../../components/ui/ClayCard';
import { ClayButton } from '../../components/ui/ClayButton';
import { ClayInput } from '../../components/ui/ClayInput';

export const RegistrasiMotorScreen = ({ navigation }: any) => {
  const { t } = useTranslation();
  const { tokens } = useTheme();
  const { colors, spacing, typography, radius } = tokens;

  const dispatch = useAppDispatch();
  const { loading } = useAppSelector((state) => state.transaction);

  const [nfcReady, setNfcReady] = useState(false);
  const [writing, setWriting] = useState(false);

  const [platNumber, setPlatNumber] = useState('');
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [color, setColor] = useState('');
  const [ownerName, setOwnerName] = useState('');

  useEffect(() => {
    checkNFCSupport();
  }, []);

  const checkNFCSupport = async () => {
    try {
      await NFCService.init();
      const supported = await NFCService.isSupported();
      if (!supported) {
        Alert.alert(
          t('admin.registrasi.nfcUnavailable'),
          t('admin.registrasi.nfcUnavailableMsg'),
          [{ text: t('common.confirm') }]
        );
      }
      setNfcReady(true);
    } catch (error) {
      console.error('NFC init error:', error);
      setNfcReady(true);
    }
  };

  const validateForm = () => {
    if (!platNumber.trim()) {
      Alert.alert(t('admin.registrasi.warningTitle'), t('admin.registrasi.warningPlate'));
      return false;
    }
    if (!brand.trim()) {
      Alert.alert(t('admin.registrasi.warningTitle'), t('admin.registrasi.warningBrand'));
      return false;
    }
    if (!ownerName.trim()) {
      Alert.alert(t('admin.registrasi.warningTitle'), t('admin.registrasi.warningOwner'));
      return false;
    }
    return true;
  };

  const handleWriteNFC = async () => {
    if (!validateForm()) return;

    setWriting(true);

    try {
      dispatch(setLoading(true));

      let nfcTagId = '';

      if (nfcReady) {
        try {
          const readResult = await NFCService.readTag();
          nfcTagId = readResult.id;

          const vehicleData = `${brand} ${model} - ${platNumber}`;
          await NFCService.writeTag(vehicleData);
        } catch (nfcError) {
          console.error('NFC operation failed:', nfcError);
          Alert.alert(
            t('admin.registrasi.writeFailed'),
            t('admin.registrasi.writeFailedMsg')
          );
          return;
        }
      } else {
        Alert.alert(
          t('admin.registrasi.nfcNotReady'),
          t('admin.registrasi.nfcNotReadyMsg')
        );
        return;
      }

      const result = await registerMotorcycle({
        platNumber,
        brand,
        model,
        color,
        ownerName,
        nfcUid: nfcTagId,
      });

      if (!result.success) {
        Alert.alert(t('admin.registrasi.regFailed'), result.message);
        return;
      }

      Alert.alert(
        t('admin.registrasi.regSuccess'),
        t('admin.registrasi.regSuccessBody', {
          nfcUid: result.nfcUid,
          vehicle: result.vehicleLabel,
          owner: result.ownerName,
        }),
        [
          {
            text: t('common.confirm'),
            onPress: () => {
              setPlatNumber('');
              setBrand('');
              setModel('');
              setColor('');
              setOwnerName('');
            },
          },
        ]
      );
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : t('admin.registrasi.nfcErrorMsg');
      Alert.alert(t('common.error'), message);
    } finally {
      dispatch(setLoading(false));
      setWriting(false);
    }
  };

  const renderField = (
    label: string,
    value: string,
    onChangeText: (text: string) => void,
    placeholder: string,
    options?: { autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters' }
  ) => (
    <View style={styles.inputGroup}>
      <Text style={[styles.label, { color: colors.onSurface, fontSize: typography.caption.fontSize }]}>
        {label}
      </Text>
      <ClayInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        autoCapitalize={options?.autoCapitalize ?? 'words'}
        style={styles.clayInputOverride}
      />
    </View>
  );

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
            {t('admin.registrasi.title')}
          </Text>
          <Text style={[styles.headerSubtitle, { color: 'rgba(255, 255, 255, 0.8)' }]}>
            {t('admin.registrasi.subtitle')}
          </Text>
        </View>
      </LinearGradient>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          style={styles.content}
          contentContainerStyle={[styles.contentContainer, { padding: spacing.screenPadding }]}
          keyboardShouldPersistTaps="handled"
        >
          <ClayCard style={styles.formCard}>
            <View style={styles.formHeader}>
              <Text style={styles.formIcon}>🏍️</Text>
              <Text
                style={[
                  styles.formTitle,
                  { color: colors.onSurface, fontSize: typography.title.fontSize },
                ]}
              >
                {t('admin.registrasi.vehicleData')}
              </Text>
            </View>

            {renderField(
              `${t('admin.registrasi.plateNumber')} *`,
              platNumber,
              setPlatNumber,
              t('admin.registrasi.platePlaceholder'),
              { autoCapitalize: 'characters' }
            )}
            {renderField(
              `${t('admin.registrasi.brand')} *`,
              brand,
              setBrand,
              t('admin.registrasi.brandPlaceholder')
            )}
            {renderField(
              t('admin.registrasi.model'),
              model,
              setModel,
              t('admin.registrasi.modelPlaceholder')
            )}
            {renderField(
              t('admin.registrasi.color'),
              color,
              setColor,
              t('admin.registrasi.colorPlaceholder')
            )}
            {renderField(
              `${t('admin.registrasi.ownerName')} *`,
              ownerName,
              setOwnerName,
              t('admin.registrasi.ownerPlaceholder')
            )}
          </ClayCard>

          <ClayButton
            label={`✍️ ${t('admin.registrasi.writeButton')}`}
            onPress={handleWriteNFC}
            loading={writing || loading}
            disabled={writing || loading}
            variant="primary"
            style={styles.writeButton}
          />

          {nfcReady && (
            <ClayCard style={styles.statusBadgeCard} elevated={false}>
              <View style={styles.statusBadgeInner}>
                <View style={[styles.statusDot, { backgroundColor: colors.success }]} />
                <Text style={[styles.statusText, { color: colors.marineBlue }]}>
                  {t('admin.registrasi.nfcReady')}
                </Text>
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
              📖 {t('admin.registrasi.instructions')}
            </Text>
            {[
              t('admin.registrasi.step1'),
              t('admin.registrasi.step2'),
              t('admin.registrasi.step3'),
              t('admin.registrasi.step4'),
            ].map((step, index) => (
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
            ))}
          </ClayCard>
        </ScrollView>
      </KeyboardAvoidingView>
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
  keyboardView: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 32,
  },
  formCard: {
    padding: 24,
    marginBottom: 20,
  },
  formHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  formIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  formTitle: {
    fontWeight: 'bold',
  },
  inputGroup: {
    marginBottom: 4,
  },
  label: {
    fontWeight: '600',
    marginBottom: 8,
  },
  clayInputOverride: {
    marginBottom: 0,
  },
  writeButton: {
    marginBottom: 16,
  },
  statusBadgeCard: {
    alignSelf: 'center',
    marginBottom: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  statusBadgeInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  statusText: {
    fontSize: 13,
    fontWeight: '600',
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
