/**
 * MARKIR - Notifikasi Screen
 * Notification History with Mark-All-Read
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SectionList,
  TouchableOpacity,
  Switch,
  RefreshControl,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { Notification, NotificationType } from '../../types/notification';
import { useTheme } from '../../theme/ThemeContext';
import { ScreenHeader } from '../../components/ui/ScreenHeader';
import { ClayCard } from '../../components/ui/ClayCard';
import { useHaptics } from '../../hooks/useHaptics';

export const NotifikasiScreen = ({ navigation }: any) => {
  const { t } = useTranslation();
  const { tokens } = useTheme();
  const { triggerImpact } = useHaptics();
  const { colors, spacing, typography } = tokens;

  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      title: 'Parkir Berhasil',
      message: 'Anda telah parkir di Area A12. Durasi: 2 jam.',
      type: 'success',
      timestamp: new Date().toISOString(),
      read: false,
    },
    {
      id: '2',
      title: 'Saldo Wallet Terisi',
      message: 'Top up Rp 100.000 berhasil. Saldo Anda sekarang Rp 350.000.',
      type: 'success',
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      read: false,
    },
    {
      id: '3',
      title: 'Membership Berakhir',
      message: 'Membership Premium Anda akan berakhir dalam 7 hari. Perpanjang sekarang!',
      type: 'warning',
      timestamp: new Date(Date.now() - 7200000).toISOString(),
      read: true,
    },
    {
      id: '4',
      title: 'Promo Spesial!',
      message: 'Diskon 50% untuk parkir di Mall Palembang. Berlaku hingga akhir bulan.',
      type: 'info',
      timestamp: new Date(Date.now() - 86400000).toISOString(),
      read: true,
    },
    {
      id: '5',
      title: 'Parkir Selesai',
      message: 'Total biaya parkir: Rp 15.000. Sisa saldo: Rp 335.000.',
      type: 'info',
      timestamp: new Date(Date.now() - 172800000).toISOString(),
      read: true,
    },
  ]);

  const groupNotificationsByDate = () => {
    const today: Notification[] = [];
    const thisWeek: Notification[] = [];
    const older: Notification[] = [];

    const now = Date.now();
    const oneDayAgo = now - 86400000;
    const oneWeekAgo = now - 604800000;

    notifications.forEach((notif) => {
      const timestamp = new Date(notif.timestamp).getTime();
      if (timestamp > oneDayAgo) {
        today.push(notif);
      } else if (timestamp > oneWeekAgo) {
        thisWeek.push(notif);
      } else {
        older.push(notif);
      }
    });

    const sections = [];
    if (today.length > 0) sections.push({ title: t('notifications.today'), data: today });
    if (thisWeek.length > 0) sections.push({ title: t('notifications.thisWeek'), data: thisWeek });
    if (older.length > 0) sections.push({ title: t('notifications.older'), data: older });

    return sections;
  };

  const handleMarkAllRead = () => {
    void triggerImpact();
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    Alert.alert(t('common.success'), t('notifications.markAllReadSuccess'));
  };

  const handleToggleNotifications = (value: boolean) => {
    void triggerImpact();
    setNotificationsEnabled(value);
    Alert.alert(
      value ? t('notifications.enabledTitle') : t('notifications.disabledTitle'),
      value ? t('notifications.enabledBody') : t('notifications.disabledBody')
    );
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      Alert.alert(t('common.success'), t('notifications.refreshSuccess'));
    }, 1500);
  };

  const handleNotificationPress = (notification: Notification) => {
    void triggerImpact();
    setNotifications((prev) =>
      prev.map((n) => (n.id === notification.id ? { ...n, read: true } : n))
    );

    if (notification.type === 'warning' && notification.title.includes('Membership')) {
      navigation.navigate('StatusMembership');
    } else if (notification.type === 'info' && notification.title.includes('Promo')) {
      navigation.navigate('Promotion');
    }
  };

  const getIconConfig = (type: NotificationType) => {
    switch (type) {
      case 'success':
        return { name: 'checkmark-circle' as const, color: colors.success };
      case 'warning':
        return { name: 'warning' as const, color: colors.warning };
      case 'error':
        return { name: 'close-circle' as const, color: colors.error };
      case 'info':
      default:
        return { name: 'information-circle' as const, color: colors.primaryContainer };
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  };

  const renderNotificationItem = ({ item }: { item: Notification }) => {
    const iconConfig = getIconConfig(item.type);

    return (
      <TouchableOpacity
        onPress={() => handleNotificationPress(item)}
        activeOpacity={0.7}
      >
        <View
          style={[
            styles.notificationRow,
            {
              backgroundColor: !item.read ? `${colors.primaryContainer}08` : colors.surface,
              borderBottomColor: colors.outlineVariant,
            },
          ]}
        >
          <View
            style={[
              styles.iconContainer,
              { backgroundColor: `${iconConfig.color}20`, borderRadius: 24 },
            ]}
          >
            <Ionicons name={iconConfig.name} size={24} color={iconConfig.color} />
          </View>

          <View style={styles.notificationContent}>
            <View style={styles.titleRow}>
              <Text style={[styles.notificationTitle, { color: colors.onSurface }]}>{item.title}</Text>
              {!item.read && (
                <View style={[styles.unreadDot, { backgroundColor: colors.primaryContainer }]} />
              )}
            </View>
            <Text
              style={[styles.notificationMessage, { color: colors.onSurfaceVariant }]}
              numberOfLines={2}
            >
              {item.message}
            </Text>
            <Text style={[styles.timestamp, { color: colors.muted }]}>{formatTimestamp(item.timestamp)}</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const renderSectionHeader = ({ section }: any) => (
    <View style={[styles.sectionHeader, { backgroundColor: colors.surface, paddingHorizontal: spacing.screenPadding }]}>
      <Text style={[styles.sectionTitle, { color: colors.onSurfaceVariant, fontSize: typography.label.fontSize }]}>
        {section.title}
      </Text>
    </View>
  );

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.surface }]} edges={['top']}>
      <ScreenHeader
        title={t('notifications.title')}
        onBack={() => navigation.goBack()}
      />

      <ClayCard style={[styles.controlsSection, { marginHorizontal: spacing.screenPadding, marginTop: spacing.md, padding: spacing.md }]}>
        <View style={styles.controlRow}>
          <View style={styles.controlLeft}>
            <Ionicons name="notifications" size={20} color={colors.primaryContainer} />
            <Text style={[styles.controlLabel, { color: colors.onSurface }]}>
              {t('notifications.pushNotifications')}
            </Text>
          </View>
          <Switch
            value={notificationsEnabled}
            onValueChange={handleToggleNotifications}
            trackColor={{ false: colors.outlineVariant, true: colors.primaryContainer }}
            thumbColor={colors.white}
          />
        </View>

        {unreadCount > 0 && (
          <TouchableOpacity
            style={[
              styles.markAllButton,
              {
                borderColor: colors.primaryContainer,
                backgroundColor: colors.surfaceContainerLow,
              },
            ]}
            onPress={handleMarkAllRead}
          >
            <Ionicons name="checkmark-done" size={18} color={colors.primaryContainer} />
            <Text style={[styles.markAllText, { color: colors.primaryContainer }]}>
              {t('notifications.markAllReadCount', { count: unreadCount })}
            </Text>
          </TouchableOpacity>
        )}
      </ClayCard>

      <SectionList
        sections={groupNotificationsByDate()}
        renderItem={renderNotificationItem}
        renderSectionHeader={renderSectionHeader}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={[colors.primaryContainer]}
            tintColor={colors.primaryContainer}
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="notifications-off-outline" size={80} color={colors.muted} />
            <Text style={[styles.emptyTitle, { color: colors.onSurface, fontSize: typography.title.fontSize }]}>
              {t('notifications.empty')}
            </Text>
            <Text style={[styles.emptyText, { color: colors.onSurfaceVariant }]}>
              {t('notifications.emptyDescription')}
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  controlsSection: { marginBottom: 8 },
  controlRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  controlLeft: { flexDirection: 'row', alignItems: 'center' },
  controlLabel: { fontSize: 16, fontWeight: '600', marginLeft: 10 },
  markAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginTop: 12,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
  },
  markAllText: { fontSize: 14, fontWeight: '600', marginLeft: 6 },
  listContent: { paddingBottom: 20 },
  sectionHeader: { paddingVertical: 12 },
  sectionTitle: { fontWeight: '700', textTransform: 'uppercase' },
  notificationRow: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  iconContainer: {
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  notificationContent: { flex: 1 },
  titleRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  notificationTitle: { fontSize: 16, fontWeight: '700', flex: 1 },
  unreadDot: { width: 8, height: 8, borderRadius: 4, marginLeft: 8 },
  notificationMessage: { fontSize: 14, lineHeight: 20, marginBottom: 6 },
  timestamp: { fontSize: 12 },
  emptyState: { alignItems: 'center', justifyContent: 'center', paddingVertical: 100 },
  emptyTitle: { fontWeight: '700', marginTop: 16, marginBottom: 8 },
  emptyText: { fontSize: 14, textAlign: 'center' },
});
