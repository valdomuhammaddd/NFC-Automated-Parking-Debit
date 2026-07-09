/**
 * MARKIR - Modern Admin Dashboard
 * @author Valdo Muhammad
 * @description Beautiful admin dashboard with modern gradient UI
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
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { useAppSelector, useAppDispatch } from '../../redux/hooks';
import { logoutUser } from '../../redux/slices/authSlice_api';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AdminStackParamList } from '../../data/types';
import { useTheme } from '../../theme/ThemeContext';
import { ClayCard } from '../../components/ui/ClayCard';
import { MascotConeFAB } from '../../components/neo3d/MascotConeFAB';
import { useAdminDashboardQuery } from '../../hooks/queries/useAdminDashboardQuery';
import { MarkirSkeletonStatGrid } from '../../components/common/MarkirSkeleton';

type AdminHomeScreenProps = {
  navigation: NativeStackNavigationProp<AdminStackParamList, 'AdminHome'>;
};

export const AdminHomeScreen = ({ navigation }: AdminHomeScreenProps) => {
  const { t } = useTranslation();
  const { tokens } = useTheme();
  const { colors, spacing, radius } = tokens;

  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const { transactions } = useAppSelector((state) => state.transaction);
  const { data: dashboardTransactions, isPending: isDashboardPending } = useAdminDashboardQuery(
    user?.id
  );

  const reduxTodayTransactions = transactions.filter(
    (tx) => new Date(tx.createdAt).toDateString() === new Date().toDateString()
  );

  const todayTransactions =
    dashboardTransactions !== undefined
      ? dashboardTransactions.map((tx) => ({
          id: tx.transaction_id.toString(),
          userId: tx.user_id,
          vehicleId: tx.nfc_uid,
          locationId: tx.location ?? 'MARKIR',
          type: 'parking' as const,
          amount: Number(tx.amount_charged),
          status:
            tx.status_bayar === 'LUNAS'
              ? ('completed' as const)
              : tx.status_bayar === 'TERTUNGGAK'
                ? ('failed' as const)
                : ('pending' as const),
          paymentMethod: 'NFC',
          createdAt: tx.timestamp || tx.created_at,
        }))
      : reduxTodayTransactions;

  const showStatsSkeleton = isDashboardPending && dashboardTransactions === undefined;
  const totalToday = todayTransactions.reduce((sum, tx) => sum + tx.amount, 0);
  const lunas = todayTransactions.filter((tx) => tx.status === 'completed').length;
  const tunggakan = todayTransactions.filter(
    (tx) => tx.status === 'pending' || tx.status === 'failed'
  ).length;

  const handleLogout = () => {
    Alert.alert(t('admin.logoutTitle'), t('admin.logoutConfirm'), [
      { text: t('common.cancel'), style: 'cancel' },
      { text: t('common.logout'), onPress: () => dispatch(logoutUser()), style: 'destructive' },
    ]);
  };

  const managementMenus = [
    {
      id: 1,
      title: t('admin.managePromotions'),
      subtitle: t('admin.managePromotionsSub'),
      icon: 'pricetag',
      gradient: ['#FF6B6B', '#EE5A6F'],
      onPress: () => (navigation as any).navigate('ManagePromotions'),
    },
    {
      id: 2,
      title: t('admin.manageUsers'),
      subtitle: t('admin.manageUsersSub'),
      icon: 'people',
      gradient: ['#4ECDC4', '#44A08D'],
      onPress: () => Alert.alert(t('admin.manageUsers'), t('admin.manageUsersSoon')),
    },
    {
      id: 3,
      title: t('admin.manageTransactions'),
      subtitle: t('admin.manageTransactionsSub'),
      icon: 'receipt',
      gradient: ['#45B7D1', '#3A9FBC'],
      onPress: () =>
        Alert.alert(
          t('admin.manageTransactions'),
          t('admin.manageTransactionsCount', { count: transactions.length })
        ),
    },
    {
      id: 4,
      title: t('admin.manageVehicles'),
      subtitle: t('admin.manageVehiclesSub'),
      icon: 'car',
      gradient: ['#96CEB4', '#7CB342'],
      onPress: () => Alert.alert(t('admin.manageVehicles'), t('admin.manageVehiclesSoon')),
    },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.surface }]}>
      <LinearGradient
        colors={[colors.marineBlue, colors.primaryContainer, colors.primaryDark]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.headerGradient}
      >
        <SafeAreaView edges={['top']}>
          <View style={[styles.headerContent, { paddingHorizontal: spacing.lg }]}>
            <View style={styles.headerTop}>
              <View style={styles.headerLeft}>
                <MascotConeFAB size={44} />
                <View
                  style={[
                    styles.avatarContainer,
                    {
                      marginLeft: spacing.sm,
                      marginRight: spacing.md,
                      borderColor: 'rgba(255,255,255,0.3)',
                    },
                  ]}
                >
                  <Ionicons name="shield-checkmark" size={28} color={colors.warning} />
                </View>
                <View style={styles.headerTextBlock}>
                  <Text style={styles.greeting}>{t('admin.greeting')}</Text>
                  <Text style={[styles.userName, { color: colors.white }]}>{user?.name}</Text>
                </View>
              </View>
              <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn}>
                <Ionicons name="log-out-outline" size={24} color={colors.white} />
              </TouchableOpacity>
            </View>

            <View style={[styles.statsContainer, { marginTop: spacing.sm }]}>
              {showStatsSkeleton ? (
                <MarkirSkeletonStatGrid />
              ) : (
              <>
              <View style={[styles.statsRow, { marginBottom: spacing.md }]}>
                <ClayCard style={[styles.statCard, { marginHorizontal: spacing.xs }]}>
                  <View style={[styles.statIconWrapper, { backgroundColor: colors.surfaceContainerLow }]}>
                    <Ionicons name="cash-outline" size={24} color={colors.success} />
                  </View>
                  <Text style={[styles.statValue, { color: colors.onSurface }]}>
                    {t('common.currency')} {(totalToday / 1000).toFixed(0)}K
                  </Text>
                  <Text style={[styles.statLabel, { color: colors.onSurfaceVariant }]}>
                    {t('admin.revenue')}
                  </Text>
                </ClayCard>

                <ClayCard style={[styles.statCard, { marginHorizontal: spacing.xs }]}>
                  <View
                    style={[
                      styles.statIconWrapper,
                      { backgroundColor: `${colors.success}20` },
                    ]}
                  >
                    <Ionicons name="checkmark-circle-outline" size={24} color={colors.success} />
                  </View>
                  <Text style={[styles.statValue, { color: colors.success }]}>{lunas}</Text>
                  <Text style={[styles.statLabel, { color: colors.onSurfaceVariant }]}>
                    {t('admin.paid')}
                  </Text>
                </ClayCard>
              </View>

              <View style={styles.statsRow}>
                <ClayCard style={[styles.statCard, { marginHorizontal: spacing.xs }]}>
                  <View
                    style={[
                      styles.statIconWrapper,
                      { backgroundColor: `${colors.error}15` },
                    ]}
                  >
                    <Ionicons name="alert-circle-outline" size={24} color={colors.error} />
                  </View>
                  <Text style={[styles.statValue, { color: colors.error }]}>{tunggakan}</Text>
                  <Text style={[styles.statLabel, { color: colors.onSurfaceVariant }]}>
                    {t('admin.outstanding')}
                  </Text>
                </ClayCard>

                <ClayCard style={[styles.statCard, { marginHorizontal: spacing.xs }]}>
                  <View
                    style={[
                      styles.statIconWrapper,
                      { backgroundColor: `${colors.primaryContainer}20` },
                    ]}
                  >
                    <Ionicons name="receipt-outline" size={24} color={colors.primaryContainer} />
                  </View>
                  <Text style={[styles.statValue, { color: colors.primaryContainer }]}>
                    {todayTransactions.length}
                  </Text>
                  <Text style={[styles.statLabel, { color: colors.onSurfaceVariant }]}>
                    {t('admin.transactions')}
                  </Text>
                </ClayCard>
              </View>
              </>
              )}
            </View>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={[styles.section, { paddingHorizontal: spacing.lg, marginTop: spacing.lg }]}>
          <View style={[styles.sectionHeader, { marginBottom: spacing.md }]}>
            <Text style={[styles.sectionTitle, { color: colors.onSurface }]}>
              {t('admin.managementTitle')}
            </Text>
            <Text style={[styles.sectionSubtitle, { color: colors.onSurfaceVariant }]}>
              {t('admin.managementSubtitle')}
            </Text>
          </View>

          <View style={[styles.managementGrid, { marginHorizontal: -spacing.xs }]}>
            {managementMenus.map((menu) => (
              <TouchableOpacity
                key={menu.id}
                style={[styles.managementCard, { padding: spacing.xs }]}
                onPress={menu.onPress}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={menu.gradient as [string, string]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={[styles.managementCardGradient, { borderRadius: radius.lg, padding: spacing.lg }]}
                >
                  <View style={styles.managementIconContainer}>
                    <Ionicons name={menu.icon as keyof typeof Ionicons.glyphMap} size={32} color={colors.white} />
                  </View>
                  <Text style={[styles.managementTitle, { color: colors.white }]}>{menu.title}</Text>
                  <Text style={styles.managementSubtitle}>{menu.subtitle}</Text>
                  <View style={[styles.arrowContainer, { bottom: spacing.md, right: spacing.md }]}>
                    <Ionicons name="arrow-forward" size={20} color="rgba(255,255,255,0.8)" />
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={[styles.section, { paddingHorizontal: spacing.lg, marginTop: spacing.lg }]}>
          <View style={[styles.sectionHeader, { marginBottom: spacing.md }]}>
            <Text style={[styles.sectionTitle, { color: colors.onSurface }]}>
              {t('admin.nfcOpsTitle')}
            </Text>
            <Text style={[styles.sectionSubtitle, { color: colors.onSurfaceVariant }]}>
              {t('admin.nfcOpsSubtitle')}
            </Text>
          </View>

          <TouchableOpacity
            style={[styles.nfcCard, { marginBottom: spacing.md, borderRadius: radius.lg }]}
            onPress={() => navigation.navigate('RegistrasiMotor')}
            activeOpacity={0.9}
          >
            <LinearGradient
              colors={['#4facfe', '#00f2fe']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[styles.nfcCardGradient, { padding: spacing.lg }]}
            >
              <View style={styles.nfcLeft}>
                <View style={styles.nfcIconBg}>
                  <Ionicons name="bicycle-outline" size={28} color="#4facfe" />
                </View>
                <View>
                  <Text style={[styles.nfcTitle, { color: colors.white }]}>{t('admin.regMotor')}</Text>
                  <Text style={styles.nfcSubtitle}>{t('admin.regMotorSub')}</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={28} color="rgba(255,255,255,0.9)" />
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.nfcCard, { marginBottom: spacing.md, borderRadius: radius.lg }]}
            onPress={() => navigation.navigate('Penagihan')}
            activeOpacity={0.9}
          >
            <LinearGradient
              colors={['#667eea', '#764ba2']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[styles.nfcCardGradient, { padding: spacing.lg }]}
            >
              <View style={styles.nfcLeft}>
                <View style={styles.nfcIconBg}>
                  <Ionicons name="scan-outline" size={28} color="#667eea" />
                </View>
                <View>
                  <Text style={[styles.nfcTitle, { color: colors.white }]}>{t('admin.scanParking')}</Text>
                  <Text style={styles.nfcSubtitle}>{t('admin.scanParkingSub')}</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={28} color="rgba(255,255,255,0.9)" />
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.nfcCard, { marginBottom: spacing.md, borderRadius: radius.lg }]}
            onPress={() => navigation.navigate('WriteNFC')}
            activeOpacity={0.9}
          >
            <LinearGradient
              colors={['#f093fb', '#f5576c']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[styles.nfcCardGradient, { padding: spacing.lg }]}
            >
              <View style={styles.nfcLeft}>
                <View style={styles.nfcIconBg}>
                  <Ionicons name="create-outline" size={28} color="#f093fb" />
                </View>
                <View>
                  <Text style={[styles.nfcTitle, { color: colors.white }]}>{t('admin.writeNfc')}</Text>
                  <Text style={styles.nfcSubtitle}>{t('admin.writeNfcSub')}</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={28} color="rgba(255,255,255,0.9)" />
            </LinearGradient>
          </TouchableOpacity>
        </View>

        <View style={[styles.section, { paddingHorizontal: spacing.lg, marginTop: spacing.lg }]}>
          <View style={[styles.sectionHeader, { marginBottom: spacing.md }]}>
            <Text style={[styles.sectionTitle, { color: colors.onSurface }]}>
              {t('admin.recentTransactions')}
            </Text>
            <Text style={[styles.sectionSubtitle, { color: colors.onSurfaceVariant }]}>
              {t('admin.today')}
            </Text>
          </View>

          <ClayCard style={styles.transactionsCard}>
            {todayTransactions.slice(0, 5).map((transaction, index) => (
              <View
                key={index}
                style={[
                  styles.transactionItem,
                  { padding: spacing.lg, borderBottomColor: colors.outlineVariant },
                ]}
              >
                <View style={styles.transactionLeft}>
                  <View
                    style={[
                      styles.transactionIconBg,
                      {
                        marginRight: spacing.md,
                        backgroundColor:
                          transaction.status === 'completed'
                            ? `${colors.success}20`
                            : `${colors.error}15`,
                      },
                    ]}
                  >
                    <Ionicons
                      name={
                        transaction.status === 'completed' ? 'checkmark-circle' : 'alert-circle'
                      }
                      size={24}
                      color={transaction.status === 'completed' ? colors.success : colors.error}
                    />
                  </View>
                  <View>
                    <Text style={[styles.transactionTag, { color: colors.onSurface }]}>
                      {transaction.locationId || 'Location'}
                    </Text>
                    <Text style={[styles.transactionTime, { color: colors.onSurfaceVariant }]}>
                      {new Date(transaction.createdAt).toLocaleTimeString('id-ID', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </Text>
                  </View>
                </View>
                <View style={styles.transactionRight}>
                  <Text style={[styles.transactionAmount, { color: colors.onSurface }]}>
                    {transaction.amount === 0
                      ? t('admin.free')
                      : `${t('common.currency')} ${transaction.amount.toLocaleString('id-ID')}`}
                  </Text>
                  <View
                    style={[
                      styles.statusBadge,
                      {
                        paddingHorizontal: spacing.sm,
                        backgroundColor:
                          transaction.status === 'completed'
                            ? colors.success
                            : transaction.status === 'pending'
                              ? colors.warning
                              : colors.error,
                      },
                    ]}
                  >
                    <Text style={[styles.statusText, { color: colors.white }]}>
                      {transaction.status === 'completed'
                        ? t('admin.statusPaid')
                        : transaction.status === 'pending'
                          ? t('admin.statusPending')
                          : t('admin.statusFailed')}
                    </Text>
                  </View>
                </View>
              </View>
            ))}

            {todayTransactions.length === 0 && (
              <View style={[styles.emptyState, { paddingVertical: spacing.xl }]}>
                <View
                  style={[
                    styles.emptyIconBg,
                    { marginBottom: spacing.md, backgroundColor: colors.surfaceContainerLow },
                  ]}
                >
                  <Ionicons name="receipt-outline" size={48} color={colors.muted} />
                </View>
                <Text style={[styles.emptyText, { color: colors.onSurface, marginBottom: spacing.xs }]}>
                  {t('admin.emptyTransactions')}
                </Text>
                <Text style={[styles.emptySubtext, { color: colors.onSurfaceVariant }]}>
                  {t('admin.emptyTransactionsSub')}
                </Text>
              </View>
            )}
          </ClayCard>
        </View>

        <View style={[styles.section, { paddingHorizontal: spacing.lg, marginTop: spacing.lg }]}>
          <TouchableOpacity
            onPress={() => navigation.navigate('About')}
            activeOpacity={0.8}
          >
            <ClayCard style={[styles.aboutButton, { padding: spacing.lg }]}>
              <Ionicons name="information-circle-outline" size={24} color={colors.primary} />
              <Text
                style={[
                  styles.aboutButtonText,
                  { color: colors.onSurface, marginLeft: spacing.md },
                ]}
              >
                {t('admin.aboutApp')}
              </Text>
              <Ionicons name="chevron-forward" size={24} color={colors.onSurfaceVariant} />
            </ClayCard>
          </TouchableOpacity>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerGradient: {
    paddingBottom: 32,
  },
  headerContent: {},
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
    marginBottom: 24,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  headerTextBlock: {
    flex: 1,
  },
  avatarContainer: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
  },
  greeting: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 4,
  },
  userName: {
    fontSize: 20,
    fontWeight: '700',
  },
  logoutBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsContainer: {},
  statsRow: {
    flexDirection: 'row',
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    padding: 24,
  },
  statIconWrapper: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
  },
  scrollView: {
    flex: 1,
  },
  section: {},
  sectionHeader: {},
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
  },
  managementGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  managementCard: {
    width: '50%',
  },
  managementCardGradient: {
    minHeight: 140,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
  managementIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  managementTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  managementSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 8,
  },
  arrowContainer: {
    position: 'absolute',
  },
  nfcCard: {
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  nfcCardGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  nfcLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  nfcIconBg: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.95)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  nfcTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  nfcSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
  },
  transactionsCard: {
    overflow: 'hidden',
  },
  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  transactionIconBg: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  transactionTag: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  transactionTime: {
    fontSize: 12,
  },
  transactionRight: {
    alignItems: 'flex-end',
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  statusBadge: {
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
  },
  emptyState: {
    alignItems: 'center',
  },
  emptyIconBg: {
    width: 96,
    height: 96,
    borderRadius: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
  },
  emptySubtext: {
    fontSize: 14,
  },
  aboutButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  aboutButtonText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
  },
});
