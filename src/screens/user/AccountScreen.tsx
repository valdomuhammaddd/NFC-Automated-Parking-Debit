/**
 * MARKIR - Account / Profile Screen
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { useAppSelector, useAppDispatch } from '../../redux/hooks';
import { logoutUser } from '../../redux/slices/authSlice_api';
import { useTheme } from '../../theme/ThemeContext';
import { setAppLanguage } from '../../i18n';
import { MascotConeFAB } from '../../components/neo3d/MascotConeFAB';
import { useHaptics } from '../../hooks/useHaptics';
import type { ThemePreference } from '../../theme/ThemeContext';

export const AccountScreen = () => {
  const { t, i18n } = useTranslation();
  const { tokens, preference, setPreference, isDark } = useTheme();
  const navigation = useNavigation<any>();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const { triggerImpact } = useHaptics();
  const { colors, shadows } = tokens;

  const handleLogout = () => {
    Alert.alert(t('account.logoutTitle'), t('account.logoutConfirm'), [
      { text: t('common.cancel'), style: 'cancel' },
      { text: t('account.logoutAction'), style: 'destructive', onPress: () => dispatch(logoutUser()) },
    ]);
  };

  const navigateParent = (screen: string) => {
    void triggerImpact();
    const parent = navigation.getParent();
    if (parent) parent.navigate(screen);
  };

  const menuItems = [
    { icon: 'person-outline' as const, labelKey: 'account.personalInfo', onPress: () => navigateParent('InformasiPribadi') },
    { icon: 'card-outline' as const, labelKey: 'account.membership', onPress: () => navigateParent('StatusMembership') },
    { icon: 'car-outline' as const, labelKey: 'account.myVehicles', onPress: () => navigateParent('KendaraanSaya') },
    { icon: 'notifications-outline' as const, labelKey: 'account.notifications', onPress: () => navigateParent('Notifikasi') },
    { icon: 'help-circle-outline' as const, labelKey: 'account.helpCenter', onPress: () => navigateParent('PusatBantuan') },
    { icon: 'information-circle-outline' as const, labelKey: 'account.about', onPress: () => navigateParent('About') },
  ];

  const cycleTheme = () => {
    const order: ThemePreference[] = ['light', 'dark', 'system'];
    const next = order[(order.indexOf(preference) + 1) % order.length];
    void setPreference(next);
  };

  const toggleLanguage = () => {
    const next = i18n.language === 'id' ? 'en' : 'id';
    void setAppLanguage(next);
  };

  const themeLabel =
    preference === 'light'
      ? t('account.themeLight')
      : preference === 'dark'
        ? t('account.themeDark')
        : t('account.themeSystem');

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.surface }]} edges={['top']}>
      <View style={[styles.profileHeader, shadows.card, { backgroundColor: colors.card, borderColor: colors.outlineVariant }]}>
        <MascotConeFAB size={72} />
        <View style={styles.profileInfo}>
          <Text style={[styles.userName, { color: colors.onSurface }]}>{user?.name || 'User'}</Text>
          <Text style={[styles.userEmail, { color: colors.onSurfaceVariant }]}>{user?.email}</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <View style={[styles.settingsRow, shadows.tile, { backgroundColor: colors.card }]}>
          <TouchableOpacity style={styles.settingItem} onPress={cycleTheme}>
            <Ionicons name={isDark ? 'moon' : 'sunny'} size={22} color={colors.primaryContainer} />
            <Text style={[styles.menuLabel, { color: colors.onSurface }]}>
              {t('account.theme')}: {themeLabel}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingItem} onPress={toggleLanguage}>
            <Ionicons name="language" size={22} color={colors.primaryContainer} />
            <Text style={[styles.menuLabel, { color: colors.onSurface }]}>
              {t('account.language')}: {i18n.language === 'id' ? 'ID' : 'EN'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.menuSection}>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.labelKey}
              style={[styles.menuItem, shadows.tile, { backgroundColor: colors.card }]}
              onPress={item.onPress}
              activeOpacity={0.75}
            >
              <View style={styles.menuLeft}>
                <Ionicons name={item.icon} size={22} color={colors.primaryContainer} />
                <Text style={[styles.menuLabel, { color: colors.onSurface }]}>{t(item.labelKey)}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.muted} />
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={[styles.logoutButton, shadows.tile, { backgroundColor: colors.card }]}
          onPress={handleLogout}
          activeOpacity={0.75}
        >
          <Ionicons name="log-out-outline" size={22} color={colors.error} />
          <Text style={[styles.logoutText, { color: colors.error }]}>{t('common.logout')}</Text>
        </TouchableOpacity>

        <Text style={[styles.versionText, { color: colors.muted }]}>
          {t('common.appName')} v1.0.0
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingBottom: 32 },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 16,
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    gap: 16,
  },
  profileInfo: { flex: 1 },
  userName: { fontSize: 20, fontWeight: '800', marginBottom: 4 },
  userEmail: { fontSize: 14 },
  settingsRow: { marginHorizontal: 16, marginBottom: 8, borderRadius: 16, overflow: 'hidden' },
  settingItem: { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 16 },
  menuSection: { marginTop: 8, paddingHorizontal: 16 },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 14,
    marginBottom: 10,
  },
  menuLeft: { flexDirection: 'row', alignItems: 'center', flex: 1, gap: 16 },
  menuLabel: { fontSize: 15, fontWeight: '600' },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 16,
    marginTop: 16,
    paddingVertical: 14,
    borderRadius: 14,
    gap: 8,
  },
  logoutText: { fontSize: 16, fontWeight: '700' },
  versionText: { textAlign: 'center', fontSize: 12, marginTop: 24 },
});
