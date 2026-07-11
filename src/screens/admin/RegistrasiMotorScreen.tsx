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
import { findProfileByIdentifier } from '../../services/profileService';
import type { Profile } from '../../types/supabase';
import NFCService from '../../utils/nfcService';
import { useTheme } from '../../theme/ThemeContext';
import { ClayCard } from '../../components/ui/ClayCard';
import { ClayButton } from '../../components/ui/ClayButton';
import { ClayInput } from '../../components/ui/ClayInput';

/** NFC hardware must respond within this window or the flow gives up and resets. */
const NFC_TIMEOUT_MS = 15000;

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

  // Owner binding — resolved via email/phone lookup, never free-typed. This
  // is the fix for the "relational mapping error" flaw: matching by typed
  // name silently bound vehicles to the wrong profile on duplicates/typos.
  const [ownerIdentifier, setOwnerIdentifier] = useState('');
  const [resolvedOwner, setResolvedOwner] = useState<Profile | null>(null);
  const [searchingOwner, setSearchingOwner] = useState(false);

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

  const handleOwnerIdentifierChange = (text: string) => {
    setOwnerIdentifier(text);
    // Any edit invalidates the previously resolved owner — force a fresh
    // lookup so the DB write can never bind against a stale/mismatched profile.
    if (resolvedOwner) {
      setResolvedOwner(null);
    }
  };

  const handleSearchOwner = async () => {
    if (!ownerIdentifier.trim()) {
      Alert.alert(t('admin.registrasi.warningTitle'), t('admin.registrasi.warningOwnerEmpty'));
      return;
    }

    setSearchingOwner(true);
    try {
      const profile = await findProfileByIdentifier(ownerIdentifier);
      setResolvedOwner(profile);
    } catch (err) {
      setResolvedOwner(null);
      const message = err instanceof Error ? err.message : t('admin.registrasi.ownerNotFoundMsg');
      Alert.alert(t('admin.registrasi.ownerNotFound'), message);
    } finally {
      setSearchingOwner(false);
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
    if (!resolvedOwner) {
      Alert.alert(t('admin.registrasi.warningTitle'), t('admin.registrasi.warningOwner'));
      return false;
    }
    return true;
  };

  const resetForm = () => {
    setPlatNumber('');
    setBrand('');
    setModel('');
    setColor('');
    setOwnerIdentifier('');
    setResolvedOwner(null);
  };

  const handleWriteNFC = async () => {
    // STEP 1 (fatal-flaw fix): the owner MUST already be validated against
    // Supabase — via the "Cari Pemilik" lookup — before we ever touch NFC
    // hardware. This is what `resolvedOwner` guarantees; validateForm()
    // refuses to proceed without it.
    if (!validateForm() || !resolvedOwner) return;

    setWriting(true);

    try {
      dispatch(setLoading(true));

      if (!nfcReady) {
        Alert.alert(
          t('admin.registrasi.nfcNotReady'),
          t('admin.registrasi.nfcNotReadyMsg')
        );
        return;
      }

      // STEP 2: Only now — after the owner is confirmed to exist — prompt for
      // the physical tap and read the tag's hardware UID. Bounded to
      // NFC_TIMEOUT_MS so a missing/unresponsive tag can never hang the UI.
      Alert.alert(t('admin.registrasi.waitingTagTitle'), t('admin.registrasi.waitingTagMsg'));
      let nfcTagId = '';
      try {
        const readResult = await NFCService.readTag(NFC_TIMEOUT_MS);
        nfcTagId = readResult.id;
      } catch (nfcError) {
        console.error('NFC read failed:', nfcError);
        Alert.alert(
          t('admin.registrasi.writeFailed'),
          nfcError instanceof Error ? nfcError.message : t('admin.registrasi.writeFailedMsg')
        );
        return;
      }

      // STEP 4 (DB write): persisted before the best-effort NDEF label below.
      // Deliberately ordered before the physical write — the DB row is the
      // only thing `debit_parking_retribution` ever checks, so writing the
      // tag first would risk a "phantom" tag with data on it but no
      // matching `motorcycles` row if this insert then failed (duplicate
      // plate, network hiccup, etc.).
      const result = await registerMotorcycle({
        platNumber,
        brand,
        model,
        color,
        ownerId: resolvedOwner.id,
        ownerFullName: resolvedOwner.full_name,
        nfcUid: nfcTagId,
      });

      if (!result.success) {
        Alert.alert(t('admin.registrasi.regFailed'), result.message);
        return;
      }

      // STEP 3 (best-effort NDEF label): now that the DB row exists, write a
      // human-readable label onto the tag's NDEF memory. debit_parking_retribution
      // never reads this payload (it only matches on the hardware UID), so a
      // failure here does not affect payment capability — surface it as a
      // non-blocking warning instead of failing the whole registration.
      try {
        const vehicleData = `${brand} ${model} - ${platNumber}`;
        await NFCService.writeTag(vehicleData);
      } catch (writeError) {
        console.error('NFC label write failed (registration already saved):', writeError);
        const writeErrorMessage =
          writeError instanceof Error ? writeError.message : t('admin.registrasi.writeFailedMsg');
        Alert.alert(
          t('admin.registrasi.regSuccess'),
          `${t('admin.registrasi.regSuccessBody', {
            nfcUid: result.nfcUid,
            vehicle: result.vehicleLabel,
            owner: result.ownerName,
          })}\n\n${writeErrorMessage}`,
          [
            {
              text: t('common.confirm'),
              onPress: resetForm,
            },
          ]
        );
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
            onPress: resetForm,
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
            <View style={styles.inputGroup}>
              <Text
                style={[styles.label, { color: colors.onSurface, fontSize: typography.caption.fontSize }]}
              >
                {`${t('admin.registrasi.ownerLabel')} *`}
              </Text>
              <View style={styles.ownerSearchRow}>
                <View style={styles.ownerSearchInput}>
                  <ClayInput
                    value={ownerIdentifier}
                    onChangeText={handleOwnerIdentifierChange}
                    placeholder={t('admin.registrasi.ownerPlaceholder')}
                    autoCapitalize="none"
                    keyboardType="email-address"
                    style={styles.clayInputOverride}
                  />
                </View>
                <ClayButton
                  label={t('admin.registrasi.searchOwnerButton')}
                  onPress={handleSearchOwner}
                  loading={searchingOwner}
                  disabled={searchingOwner || !ownerIdentifier.trim()}
                  variant="outline"
                  style={styles.searchOwnerButton}
                />
              </View>

              {resolvedOwner && (
                <View
                  style={[
                    styles.ownerFoundCard,
                    { backgroundColor: colors.secondaryContainer, borderRadius: radius.md },
                  ]}
                >
                  <Text style={styles.ownerFoundIcon}>✅</Text>
                  <View style={styles.ownerFoundTextGroup}>
                    <Text style={[styles.ownerFoundName, { color: colors.onSurface }]}>
                      {resolvedOwner.full_name}
                    </Text>
                    <Text style={[styles.ownerFoundContact, { color: colors.onSurfaceVariant }]}>
                      {resolvedOwner.email ?? resolvedOwner.phone}
                    </Text>
                  </View>
                </View>
              )}
            </View>
          </ClayCard>

          <ClayButton
            label={`✍️ ${t('admin.registrasi.writeButton')}`}
            onPress={handleWriteNFC}
            loading={writing || loading}
            disabled={writing || loading || !resolvedOwner}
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
  ownerSearchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  ownerSearchInput: {
    flex: 1,
  },
  searchOwnerButton: {
    height: 56,
    paddingHorizontal: 16,
  },
  ownerFoundCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    padding: 12,
  },
  ownerFoundIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  ownerFoundTextGroup: {
    flex: 1,
  },
  ownerFoundName: {
    fontSize: 14,
    fontWeight: '700',
  },
  ownerFoundContact: {
    fontSize: 12,
    marginTop: 2,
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
