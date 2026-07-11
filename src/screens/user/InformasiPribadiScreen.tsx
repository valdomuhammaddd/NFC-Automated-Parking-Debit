/**
 * MARKIR - Informasi Pribadi Screen
 * Profile Management
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { useAppSelector } from '../../redux/hooks';
import { useTheme } from '../../theme/ThemeContext';
import { ScreenHeader } from '../../components/ui/ScreenHeader';
import { ClayInput } from '../../components/ui/ClayInput';
import { ClayButton } from '../../components/ui/ClayButton';
import { ClayCard } from '../../components/ui/ClayCard';
import { useHaptics } from '../../hooks/useHaptics';

export const InformasiPribadiScreen = ({ navigation }: any) => {
  const { t } = useTranslation();
  const { tokens } = useTheme();
  const { triggerImpact } = useHaptics();
  const { colors, spacing, typography, shadows, radius } = tokens;
  const { user } = useAppSelector((state) => state.auth);

  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '081234567890');
  const [isSaving, setIsSaving] = useState(false);

  const handleSaveChanges = () => {
    void triggerImpact();
    setIsSaving(true);

    setTimeout(() => {
      setIsSaving(false);
      Alert.alert(t('common.success'), t('profile.saveSuccess'));
    }, 1000);
  };

  const handleChangePassword = () => {
    void triggerImpact();
    Alert.alert(t('profile.changePassword'), t('profile.changePasswordSoon'));
  };

  const handleChangePhoto = () => {
    void triggerImpact();
    Alert.alert(t('profile.changePhoto'), t('profile.changePhotoSoon'));
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.surface }]} edges={['top']}>
      <ScreenHeader
        title={t('profile.personalInfo')}
        onBack={() => navigation.goBack()}
      />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={[styles.avatarSection, { backgroundColor: colors.surfaceContainerLow }]}>
          <ClayCard style={styles.avatarCard} elevated>
            <View style={[styles.avatarContainer, { backgroundColor: colors.surfaceContainer }]}>
              <Ionicons name="person" size={60} color={colors.primaryContainer} />
            </View>
          </ClayCard>
          {/*
            Avatar upload is not implemented yet (no Supabase Storage
            bucket/wiring exists). Hidden in production builds so the app
            doesn't present a dead-end button during demos; keep it visible
            in dev so it stays on our radar until it's built.
          */}
          {__DEV__ && (
            <TouchableOpacity
              style={[
                styles.changePhotoBtn,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.primaryContainer,
                  borderRadius: radius.full,
                },
              ]}
              onPress={handleChangePhoto}
              activeOpacity={0.7}
            >
              <Ionicons name="camera" size={16} color={colors.primaryContainer} />
              <Text style={[styles.changePhotoText, { color: colors.primaryContainer }]}>
                {t('profile.changePhoto')}
              </Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={[styles.formSection, { padding: spacing.screenPadding }]}>
          <Text style={[styles.label, { color: colors.onSurface, fontSize: typography.caption.fontSize }]}>
            {t('profile.fullName')}
          </Text>
          <ClayInput
            icon="person-outline"
            value={name}
            onChangeText={setName}
            placeholder={t('profile.fullNamePlaceholder')}
          />

          <Text style={[styles.label, { color: colors.onSurface, fontSize: typography.caption.fontSize }]}>
            {t('profile.email')}
          </Text>
          <ClayInput
            icon="mail-outline"
            value={user?.email || 'user@example.com'}
            editable={false}
            rightIcon="lock-closed"
            style={{ color: colors.onSurfaceVariant }}
          />
          <Text style={[styles.helperText, { color: colors.muted, fontSize: typography.label.fontSize }]}>
            {t('profile.emailNotEditable')}
          </Text>

          <Text style={[styles.label, { color: colors.onSurface, fontSize: typography.caption.fontSize }]}>
            {t('profile.phone')}
          </Text>
          <ClayInput
            icon="call-outline"
            value={phone}
            onChangeText={setPhone}
            placeholder={t('profile.phonePlaceholder')}
            keyboardType="phone-pad"
          />

          {/*
            Change-password flow is not implemented yet (no Supabase
            auth.updateUser() wiring exists). Hidden in production builds so
            the app doesn't present a dead-end button during demos; keep it
            visible in dev so it stays on our radar until it's built.
          */}
          {__DEV__ && (
            <TouchableOpacity
              style={[
                styles.changePasswordBtn,
                shadows.tile,
                {
                  backgroundColor: colors.surfaceContainerLow,
                  borderRadius: radius.lg,
                  borderColor: colors.outlineVariant,
                },
              ]}
              onPress={handleChangePassword}
              activeOpacity={0.7}
            >
              <Ionicons name="key-outline" size={20} color={colors.primaryContainer} />
              <Text style={[styles.changePasswordText, { color: colors.primaryContainer }]}>
                {t('profile.changePassword')}
              </Text>
              <Ionicons name="chevron-forward" size={20} color={colors.primaryContainer} />
            </TouchableOpacity>
          )}
        </View>

        <View style={[styles.buttonSection, { paddingHorizontal: spacing.screenPadding }]}>
          <ClayButton
            label={isSaving ? t('profile.saving') : t('profile.saveChanges')}
            onPress={handleSaveChanges}
            variant="primary"
            loading={isSaving}
            disabled={isSaving}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingBottom: 32 },
  avatarSection: { alignItems: 'center', paddingVertical: 32 },
  avatarCard: { padding: 0, marginBottom: 16, borderWidth: 0 },
  avatarContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  changePhotoBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
  },
  changePhotoText: { fontSize: 14, fontWeight: '600', marginLeft: 6 },
  formSection: { paddingTop: 8 },
  label: { fontWeight: '600', marginBottom: 8 },
  helperText: { marginTop: -8, marginBottom: 16, marginLeft: 4 },
  changePasswordBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderWidth: 1,
    marginTop: 8,
  },
  changePasswordText: { flex: 1, fontSize: 14, fontWeight: '700', marginLeft: 12 },
  buttonSection: { paddingBottom: 24 },
});
