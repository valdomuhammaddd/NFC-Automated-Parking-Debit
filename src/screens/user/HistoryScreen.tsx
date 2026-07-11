/**
 * MARKIR - History Screen
 * @author Valdo Muhammad
 * Fitur: Melihat riwayat parkir dan biaya yang sudah dikeluarkan
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useTranslation } from 'react-i18next';
import { ClayCard } from '../../components/ui/ClayCard';
import { MarkirSkeletonHistoryList } from '../../components/common/MarkirSkeleton';
import { useAppSelector } from '../../redux/hooks';
import {
  useTransactionHistoryQuery,
} from '../../hooks/queries/useTransactionHistoryQuery';
import type { HistoryTransaction } from '../../services/transactionService';

export const HistoryScreen = ({ navigation }: any) => {
  const { t } = useTranslation();
  const { tokens } = useTheme();
  const { colors } = tokens;
  const { user } = useAppSelector((state) => state.auth);
  const { data: transactions = [], isPending, isFetching, refetch } = useTransactionHistoryQuery(
    user?.id
  );
  const [selectedFilter, setSelectedFilter] = useState<'ALL' | 'PAID' | 'FREE'>('ALL');

  const filteredTransactions = transactions.filter((tx) => {
    if (selectedFilter === 'ALL') return true;
    return tx.status === selectedFilter;
  });

  const totalSpent = transactions
    .filter((tx) => tx.status === 'PAID')
    .reduce((sum, tx) => sum + tx.amount, 0);

  const totalTransactions = transactions.length;
  const freeTransactions = transactions.filter((tx) => tx.status === 'FREE').length;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PAID':
        return colors.success;
      case 'FREE':
        return colors.primaryContainer;
      case 'UNPAID':
        return colors.error;
      default:
        return colors.muted;
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'PAID':
        return t('history.statusLunas');
      case 'FREE':
        return t('history.statusFree');
      case 'UNPAID':
        return t('history.statusTertunggak');
      default:
        return status;
    }
  };

  const renderTransaction = ({ item }: { item: HistoryTransaction }) => (
    <ClayCard style={styles.transactionCard} elevated>
      <View style={styles.transactionHeader}>
        <View style={styles.locationRow}>
          <Ionicons name="location" size={20} color={colors.primaryContainer} />
          <Text style={[styles.locationText, { color: colors.onSurface }]}>{item.location}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
          <Text style={styles.statusText}>{getStatusLabel(item.status)}</Text>
        </View>
      </View>

      <View style={styles.transactionDetails}>
        <View style={styles.detailRow}>
          <Ionicons name="calendar-outline" size={16} color={colors.onSurfaceVariant} />
          <Text style={[styles.detailText, { color: colors.onSurfaceVariant }]}>
            {item.date} • {item.time}
          </Text>
        </View>
        <View style={styles.detailRow}>
          <Ionicons name="time-outline" size={16} color={colors.onSurfaceVariant} />
          <Text style={[styles.detailText, { color: colors.onSurfaceVariant }]}>
            {item.duration}
          </Text>
        </View>
        <View style={styles.detailRow}>
          <Ionicons name="bicycle-outline" size={16} color={colors.onSurfaceVariant} />
          <Text style={[styles.detailText, { color: colors.onSurfaceVariant }]}>{item.vehicleType}</Text>
        </View>
        <View style={styles.detailRow}>
          <Ionicons name="wallet-outline" size={16} color={colors.onSurfaceVariant} />
          <Text style={[styles.detailText, { color: colors.onSurfaceVariant }]}>{item.paymentMethod}</Text>
        </View>
      </View>

      <View style={[styles.transactionFooter, { borderTopColor: colors.outlineVariant }]}>
        <Text style={[styles.transactionId, { color: colors.muted }]}>#{item.id}</Text>
        <Text style={[styles.transactionAmount, { color: colors.primaryContainer }]}>
          {item.amount === 0
            ? t('history.statusFree')
            : `${t('common.currency')} ${item.amount.toLocaleString('id-ID')}`}
        </Text>
      </View>
    </ClayCard>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.outlineVariant }]}>
        {navigation.canGoBack?.() ? (
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={colors.onSurface} />
          </TouchableOpacity>
        ) : (
          <View style={{ width: 40 }} />
        )}
        <View style={styles.headerTitleBlock}>
          <Text style={[styles.headerTitle, { color: colors.onSurface }]}>{t('history.title')}</Text>
          <Text style={[styles.headerSubtitle, { color: colors.onSurfaceVariant }]}>
            {t('history.subtitle')}
          </Text>
        </View>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.summaryScroll}>
        <View style={[styles.summaryCard, { backgroundColor: colors.primaryContainer }]}>
          <Ionicons name="cash-outline" size={28} color={colors.white} />
          <Text style={styles.summaryLabel}>{t('history.totalSpent')}</Text>
          <Text style={styles.summaryValue}>
            {t('common.currency')} {totalSpent.toLocaleString('id-ID')}
          </Text>
        </View>
        <View style={[styles.summaryCard, { backgroundColor: colors.success }]}>
          <Ionicons name="checkmark-circle-outline" size={28} color={colors.white} />
          <Text style={styles.summaryLabel}>{t('history.totalTransactions')}</Text>
          <Text style={styles.summaryValue}>{totalTransactions}x</Text>
        </View>
        <View style={[styles.summaryCard, { backgroundColor: colors.warning }]}>
          <Ionicons name="gift-outline" size={28} color={colors.white} />
          <Text style={styles.summaryLabel}>{t('history.free')}</Text>
          <Text style={styles.summaryValue}>{freeTransactions}x</Text>
        </View>
      </ScrollView>

      <View style={styles.filterContainer}>
        {(['ALL', 'PAID', 'FREE'] as const).map((filter) => (
          <TouchableOpacity
            key={filter}
            style={[
              styles.filterButton,
              { backgroundColor: colors.surfaceContainer, borderColor: colors.outlineVariant },
              selectedFilter === filter && {
                backgroundColor: colors.primaryContainer,
                borderColor: colors.primaryContainer,
              },
            ]}
            onPress={() => setSelectedFilter(filter)}
          >
            <Text
              style={[
                styles.filterButtonText,
                { color: colors.onSurfaceVariant },
                selectedFilter === filter && { color: colors.white },
              ]}
            >
              {filter === 'ALL'
                ? `${t('history.all')} (${transactions.length})`
                : filter === 'PAID'
                  ? `${t('history.paid')} (${transactions.filter((tx) => tx.status === 'PAID').length})`
                  : `${t('history.free')} (${transactions.filter((tx) => tx.status === 'FREE').length})`}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Transaction List */}
      {isPending && transactions.length === 0 ? (
        <MarkirSkeletonHistoryList count={5} />
      ) : (
      <FlatList
        data={filteredTransactions}
        renderItem={renderTransaction}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        refreshing={isFetching}
        onRefresh={() => void refetch()}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="receipt-outline" size={64} color={colors.muted} />
            <Text style={[styles.emptyTitle, { color: colors.onSurface }]}>{t('history.empty')}</Text>
          </View>
        }
      />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  headerTitleBlock: { flex: 1, alignItems: 'center' },
  headerSubtitle: { fontSize: 12, marginTop: 2 },
  backButton: { padding: 8 },
  headerTitle: { fontSize: 18, fontWeight: '800' },
  summaryScroll: { paddingVertical: 16, paddingHorizontal: 16 },
  summaryCard: { width: 160, padding: 16, borderRadius: 16, marginRight: 12 },
  summaryLabel: { fontSize: 12, color: 'rgba(255,255,255,0.9)', marginTop: 8, marginBottom: 4 },
  summaryValue: { fontSize: 20, fontWeight: '700', color: '#FFFFFF' },
  filterContainer: { flexDirection: 'row', paddingHorizontal: 16, marginBottom: 16, gap: 8 },
  filterButton: { flex: 1, paddingVertical: 10, paddingHorizontal: 12, borderRadius: 12, alignItems: 'center', borderWidth: 1 },
  filterButtonText: { fontSize: 12, fontWeight: '600' },
  listContainer: { paddingHorizontal: 16, paddingBottom: 24 },
  transactionCard: { marginBottom: 12, padding: 16 },
  transactionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  locationRow: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  locationText: { fontSize: 16, fontWeight: '700', marginLeft: 8, flex: 1 },
  statusBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  statusText: { fontSize: 12, fontWeight: '600', color: '#FFFFFF' },
  transactionDetails: { marginBottom: 12 },
  detailRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  detailText: { fontSize: 13, marginLeft: 8 },
  transactionFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTopWidth: 1 },
  transactionId: { fontSize: 12, fontFamily: 'monospace' },
  transactionAmount: { fontSize: 18, fontWeight: '700' },
  emptyContainer: { alignItems: 'center', justifyContent: 'center', paddingVertical: 60 },
  emptyTitle: { fontSize: 18, fontWeight: '700', marginTop: 16 },
});
