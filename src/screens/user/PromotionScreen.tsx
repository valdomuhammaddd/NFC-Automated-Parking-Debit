/**
 * MARKIR - Promotion Screen
 * @author Valdo Muhammad
 * Fitur: Menampilkan promo-promo MARKIR (membership, e-wallet, dll)
 */

import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../theme/ThemeContext';
import { ScreenHeader } from '../../components/ui/ScreenHeader';
import { ClayCard } from '../../components/ui/ClayCard';
import { ClayButton } from '../../components/ui/ClayButton';
import { usePromotionsQuery } from '../../hooks/queries/usePromotionsQuery';
import { mapPromotionToDisplay, type DisplayPromotion } from '../../utils/promotionMapper';

type Promotion = DisplayPromotion;

const CATEGORY_KEYS: Record<string, string> = {
  ALL: 'promotion.categories.all',
  MEMBERSHIP: 'promotion.categories.membership',
  'E-WALLET': 'promotion.categories.ewallet',
  PARKING: 'promotion.categories.parking',
  REFERRAL: 'promotion.categories.referral',
};

export const PromotionScreen = ({ navigation }: any) => {
  const { t } = useTranslation();
  const { tokens } = useTheme();
  const { colors, spacing, radius, typography } = tokens;
  const { data: remotePromotions = [], isLoading, refetch, isFetching } = usePromotionsQuery({
    activeOnly: true,
  });

  const promotions = useMemo(
    () => remotePromotions.map((promo, index) => mapPromotionToDisplay(promo, index)),
    [remotePromotions]
  );

  const [selectedCategory, setSelectedCategory] = React.useState<string>('ALL');

  const categories = [
    { id: 'ALL', icon: 'apps' },
    { id: 'MEMBERSHIP', icon: 'star' },
    { id: 'E-WALLET', icon: 'wallet' },
    { id: 'PARKING', icon: 'car' },
    { id: 'REFERRAL', icon: 'people' },
  ];

  const filteredPromotions =
    selectedCategory === 'ALL'
      ? promotions
      : promotions.filter((p) => p.category === selectedCategory);

  const getCategoryLabel = (categoryId: string) =>
    t(CATEGORY_KEYS[categoryId] ?? categoryId);

  const handleClaimPromo = (promo: Promotion) => {
    const termsText = promo.terms.map((term, i) => `${i + 1}. ${term}`).join('\n');

    Alert.alert(
      t('promotion.claimTitle', { title: promo.title }),
      t('promotion.claimBody', { discount: promo.discount, terms: termsText }),
      [
        { text: t('common.cancel'), style: 'cancel' },
        {
          text: t('common.confirm'),
          onPress: () => {
            Alert.alert(
              t('promotion.claimSuccess'),
              t('promotion.claimSuccessBody', { title: promo.title, date: promo.validUntil })
            );
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader
        title={t('promotion.title')}
        onBack={() => navigation.goBack()}
        showMascot
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={[styles.categoryScroll, { backgroundColor: colors.surface, borderBottomColor: colors.outlineVariant }]}
        contentContainerStyle={[styles.categoryContainer, { paddingHorizontal: spacing.screenPadding }]}
      >
        {categories.map(cat => {
          const isActive = selectedCategory === cat.id;
          return (
            <TouchableOpacity
              key={cat.id}
              style={[
                styles.categoryButton,
                {
                  borderRadius: radius.md,
                  backgroundColor: isActive ? colors.primaryContainer : colors.surfaceContainerLow,
                },
              ]}
              onPress={() => setSelectedCategory(cat.id)}
            >
              <Ionicons
                name={cat.icon as any}
                size={20}
                color={isActive ? colors.white : colors.onSurfaceVariant}
              />
              <Text
                style={[
                  styles.categoryButtonText,
                  {
                    color: isActive ? colors.white : colors.onSurfaceVariant,
                    fontSize: typography.caption.fontSize,
                  },
                ]}
              >
                {getCategoryLabel(cat.id)}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.promoList, { padding: spacing.screenPadding }]}
      >
        {isLoading && promotions.length === 0 ? (
          <View style={styles.loadingState}>
            <ActivityIndicator size="large" color={colors.primaryContainer} />
            <Text style={[styles.loadingStateText, { color: colors.onSurfaceVariant }]}>
              {t('common.loading')}
            </Text>
          </View>
        ) : (
        filteredPromotions.map(promo => (
          <ClayCard
            key={promo.id}
            style={[styles.promoCard, { borderLeftColor: promo.color, marginBottom: spacing.md }]}
          >
            <View style={styles.promoHeader}>
              <View style={[styles.promoIcon, { backgroundColor: promo.color, borderRadius: radius.md }]}>
                <Ionicons name={promo.icon as any} size={32} color={colors.white} />
              </View>
              <View style={[styles.promoBadge, { borderRadius: radius.sm, backgroundColor: colors.error }]}>
                <Text style={[styles.promoBadgeText, { color: colors.white }]}>{promo.discount}</Text>
              </View>
            </View>

            <Text style={[styles.promoTitle, { color: colors.onSurface }]}>{promo.title}</Text>
            <Text style={[styles.promoDescription, { color: colors.onSurfaceVariant }]}>{promo.description}</Text>

            <View style={styles.promoMeta}>
              <View style={styles.promoMetaItem}>
                <Ionicons name="time-outline" size={16} color={colors.onSurfaceVariant} />
                <Text style={[styles.promoMetaText, { color: colors.onSurfaceVariant }]}>
                  {t('promotion.validUntil', { date: promo.validUntil })}
                </Text>
              </View>
              <View style={styles.promoMetaItem}>
                <Ionicons name="pricetag-outline" size={16} color={colors.onSurfaceVariant} />
                <Text style={[styles.promoMetaText, { color: colors.onSurfaceVariant }]}>
                  {getCategoryLabel(promo.category)}
                </Text>
              </View>
            </View>

            <View
              style={[
                styles.promoTerms,
                { backgroundColor: colors.surfaceContainerLow, borderRadius: radius.sm },
              ]}
            >
              <Text style={[styles.promoTermsTitle, { color: colors.onSurface }]}>
                {t('promotion.termsTitle')}
              </Text>
              {promo.terms.slice(0, 2).map((term, index) => (
                <View key={index} style={styles.promoTermItem}>
                  <Text style={[styles.promoTermBullet, { color: colors.onSurfaceVariant }]}>•</Text>
                  <Text style={[styles.promoTermText, { color: colors.onSurfaceVariant }]}>{term}</Text>
                </View>
              ))}
              {promo.terms.length > 2 && (
                <Text style={[styles.promoTermMore, { color: colors.primaryContainer }]}>
                  {t('promotion.termsMore', { count: promo.terms.length - 2 })}
                </Text>
              )}
            </View>

            <ClayButton
              label={t('promotion.claim')}
              onPress={() => handleClaimPromo(promo)}
              variant="accent"
              style={{
                backgroundColor: promo.color,
                borderBottomColor: promo.color,
                height: 48,
              }}
            />
          </ClayCard>
        ))
        )}

        {!isLoading && filteredPromotions.length === 0 && (
          <View style={styles.emptyContainer}>
            <Ionicons name="gift-outline" size={64} color={colors.onSurfaceVariant} />
            <Text style={[styles.emptyTitle, { color: colors.onSurface }]}>{t('promotion.emptyTitle')}</Text>
            <Text style={[styles.emptyText, { color: colors.onSurfaceVariant }]}>{t('promotion.emptyText')}</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  categoryScroll: {
    borderBottomWidth: 1,
  },
  categoryContainer: {
    paddingVertical: 12,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 8,
  },
  categoryButtonText: {
    fontWeight: '600',
    marginLeft: 8,
  },
  promoList: {},
  loadingState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
  },
  loadingStateText: {
    marginTop: 12,
    fontSize: 14,
  },
  promoCard: {
    padding: 20,
    borderLeftWidth: 4,
  },
  promoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  promoIcon: {
    width: 60,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  promoBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  promoBadgeText: {
    fontSize: 14,
    fontWeight: '700',
  },
  promoTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
    lineHeight: 24,
  },
  promoDescription: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  promoMeta: {
    marginBottom: 16,
  },
  promoMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  promoMetaText: {
    fontSize: 13,
    marginLeft: 8,
  },
  promoTerms: {
    padding: 12,
    marginBottom: 16,
  },
  promoTermsTitle: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 8,
  },
  promoTermItem: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  promoTermBullet: {
    fontSize: 13,
    marginRight: 6,
  },
  promoTermText: {
    fontSize: 12,
    flex: 1,
    lineHeight: 18,
  },
  promoTermMore: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    textAlign: 'center',
  },
});
