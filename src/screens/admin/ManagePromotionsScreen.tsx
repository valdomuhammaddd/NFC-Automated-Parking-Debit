/**
 * MARKIR - Manage Promotions Screen (CRUD)
 * @author Valdo Muhammad
 * @description Admin screen to manage promotions: Create, Read, Update, Delete
 * Connected to Supabase Cloud
 */

import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Modal,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../theme/ThemeContext';
import { ScreenHeader } from '../../components/ui/ScreenHeader';
import { ClayCard } from '../../components/ui/ClayCard';
import { ClayInput } from '../../components/ui/ClayInput';
import { ClayButton } from '../../components/ui/ClayButton';
import * as PromotionService from '../../services/promotionService';
import { usePromotionsQuery } from '../../hooks/queries/usePromotionsQuery';
import { useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '../../lib/queryKeys';
import { mapPromotionToAdminItem, type AdminPromotionListItem } from '../../utils/promotionMapper';

type Promotion = AdminPromotionListItem;

export const ManagePromotionsScreen = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();
  const { tokens } = useTheme();
  const { colors, spacing, typography, radius } = tokens;
  const queryClient = useQueryClient();
  const {
    data: remotePromotions = [],
    isLoading,
    isFetching,
    refetch,
  } = usePromotionsQuery();
  const promotions = useMemo(
    () => remotePromotions.map(mapPromotionToAdminItem),
    [remotePromotions]
  );

  const [saving, setSaving] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [selectedPromo, setSelectedPromo] = useState<Promotion | null>(null);

  // Form state
  const [formTitle, setFormTitle] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formDiscount, setFormDiscount] = useState('');
  const [formDiscountType, setFormDiscountType] = useState<'percentage' | 'fixed'>('percentage');
  const [formCode, setFormCode] = useState('');
  const [formValidUntil, setFormValidUntil] = useState('');

  const invalidatePromotions = () =>
    queryClient.invalidateQueries({ queryKey: queryKeys.promotions() });

  const filteredPromotions = promotions.filter(
    (promo) =>
      promo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      promo.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddNew = () => {
    resetForm();
    setEditMode(false);
    setShowModal(true);
  };

  const handleEdit = (promo: Promotion) => {
    setSelectedPromo(promo);
    setFormTitle(promo.title);
    setFormDescription(promo.description);
    setFormDiscount(promo.discount.toString());
    setFormDiscountType(promo.discountType);
    setFormCode(promo.code);
    setFormValidUntil(promo.validUntil);
    setEditMode(true);
    setShowModal(true);
  };

  const handleDelete = async (promo: Promotion) => {
    Alert.alert(t('admin.promotions.deleteTitle'), t('admin.promotions.deleteConfirm', { title: promo.title }), [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('admin.promotions.delete'),
        style: 'destructive',
        onPress: async () => {
          try {
            console.log('🗑️ Deleting promotion ID:', promo.id, 'Type:', typeof promo.id);
            const promotionId = parseInt(promo.id);
            console.log('🗑️ Parsed ID:', promotionId);

            await PromotionService.deletePromotion(parseInt(promo.id, 10));
            await invalidatePromotions();

            Alert.alert(`✅ ${t('common.success')}`, t('admin.promotions.deleteSuccess'));
          } catch (error: any) {
            console.error('❌ Error deleting promotion:', error);
            console.error('❌ Error details:', error.response?.data || error.message);
            Alert.alert(
              t('common.error'),
              `${t('admin.promotions.deleteError')}: ${error.response?.data?.message || error.message}`
            );
          }
        },
      },
    ]);
  };

  const handleToggleActive = async (promo: Promotion) => {
    try {
      await PromotionService.updatePromotion(parseInt(promo.id, 10), {
        is_active: !promo.isActive,
      });
      await invalidatePromotions();
    } catch (error) {
      console.error('❌ Error toggling promotion:', error);
      Alert.alert(t('common.error'), t('admin.promotions.toggleError'));
    }
  };

  const handleSave = async () => {
    if (!formTitle || !formDescription || !formDiscount || !formCode || !formValidUntil) {
      Alert.alert(t('common.error'), t('admin.promotions.fillAll'));
      return;
    }

    try {
      setSaving(true);
      const promoData = {
        title: formTitle,
        description: formDescription,
        discount_value: parseFloat(formDiscount),
        discount_type: formDiscountType,
        code: formCode.toUpperCase(),
        valid_until: formValidUntil + 'T23:59:59Z',
        is_active: true,
      };

      if (editMode && selectedPromo) {
        await PromotionService.updatePromotion(parseInt(selectedPromo.id, 10), promoData);
        Alert.alert(`✅ ${t('common.success')}`, t('admin.promotions.updateSuccess'));
      } else {
        await PromotionService.createPromotion(promoData);
        Alert.alert(`✅ ${t('common.success')}`, t('admin.promotions.saveSuccess'));
      }

      await invalidatePromotions();
      setShowModal(false);
      resetForm();
    } catch (error) {
      console.error('❌ Error saving promotion:', error);
      Alert.alert(t('common.error'), t('admin.promotions.saveError'));
    } finally {
      setSaving(false);
    }
  };

  const resetForm = () => {
    setFormTitle('');
    setFormDescription('');
    setFormDiscount('');
    setFormDiscountType('percentage');
    setFormCode('');
    setFormValidUntil('');
    setSelectedPromo(null);
  };

  const formatDiscount = (promo: Promotion) =>
    promo.discountType === 'percentage'
      ? `${promo.discount}% OFF`
      : `${t('common.currency')} ${promo.discount.toLocaleString('id-ID')}`;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.surface }]} edges={['top']}>
      <ScreenHeader
        title={t('admin.promotions.title')}
        onBack={() => navigation.goBack()}
        right={
          <TouchableOpacity
            onPress={handleAddNew}
            style={[
              styles.addButton,
              { backgroundColor: colors.surfaceContainer, borderRadius: radius.full },
            ]}
          >
            <Ionicons name="add" size={24} color={colors.primaryContainer} />
          </TouchableOpacity>
        }
      />

      <View style={[styles.searchWrapper, { paddingHorizontal: spacing.screenPadding, paddingTop: spacing.md }]}>
        <ClayInput
          icon="search"
          placeholder={t('admin.promotions.searchPlaceholder')}
          value={searchQuery}
          onChangeText={setSearchQuery}
          rightIcon={searchQuery.length > 0 ? 'close-circle' : undefined}
          onRightIconPress={() => setSearchQuery('')}
          style={{ marginBottom: 0 }}
        />
      </View>

      {isLoading && promotions.length === 0 && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primaryContainer} />
          <Text style={[styles.loadingText, { color: colors.onSurfaceVariant }]}>
            {t('admin.promotions.loading')}
          </Text>
        </View>
      )}

      {(!isLoading || promotions.length > 0) && (
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={{ paddingHorizontal: spacing.screenPadding, paddingBottom: spacing.xl }}
          showsVerticalScrollIndicator={false}
        >
          <ClayCard style={styles.statsCard}>
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: colors.onSurface, fontSize: typography.headline.fontSize }]}>
                {promotions.length}
              </Text>
              <Text style={[styles.statLabel, { color: colors.onSurfaceVariant }]}>
                {t('admin.promotions.total')}
              </Text>
            </View>
            <View style={styles.statItem}>
              <Text
                style={[
                  styles.statValue,
                  { color: colors.success, fontSize: typography.headline.fontSize },
                ]}
              >
                {promotions.filter((p) => p.isActive).length}
              </Text>
              <Text style={[styles.statLabel, { color: colors.onSurfaceVariant }]}>
                {t('admin.promotions.active')}
              </Text>
            </View>
            <View style={styles.statItem}>
              <Text
                style={[
                  styles.statValue,
                  { color: colors.error, fontSize: typography.headline.fontSize },
                ]}
              >
                {promotions.filter((p) => !p.isActive).length}
              </Text>
              <Text style={[styles.statLabel, { color: colors.onSurfaceVariant }]}>
                {t('admin.promotions.inactive')}
              </Text>
            </View>
          </ClayCard>

          {filteredPromotions.map((promo) => (
            <ClayCard key={promo.id} style={styles.promoCard}>
              <View style={styles.promoHeader}>
                <View style={styles.promoLeft}>
                  <View
                    style={[
                      styles.promoIcon,
                      {
                        backgroundColor: promo.isActive
                          ? `${colors.success}20`
                          : colors.surfaceContainer,
                        borderRadius: radius.md,
                      },
                    ]}
                  >
                    <Ionicons
                      name="pricetag"
                      size={24}
                      color={promo.isActive ? colors.success : colors.onSurfaceVariant}
                    />
                  </View>
                  <View style={styles.promoInfo}>
                    <Text
                      style={[
                        styles.promoTitle,
                        { color: colors.onSurface, fontSize: typography.body.fontSize },
                      ]}
                    >
                      {promo.title}
                    </Text>
                    <Text style={[styles.promoCode, { color: colors.onSurfaceVariant }]}>
                      {t('admin.promotions.code', { code: promo.code })}
                    </Text>
                  </View>
                </View>
                <TouchableOpacity onPress={() => handleToggleActive(promo)} style={styles.toggleButton}>
                  <Ionicons
                    name={promo.isActive ? 'toggle' : 'toggle-outline'}
                    size={32}
                    color={promo.isActive ? colors.success : colors.muted}
                  />
                </TouchableOpacity>
              </View>

              <Text style={[styles.promoDescription, { color: colors.onSurfaceVariant }]}>
                {promo.description}
              </Text>

              <View style={styles.promoDetails}>
                <View style={styles.promoDetailItem}>
                  <Ionicons name="gift-outline" size={16} color={colors.primaryContainer} />
                  <Text style={[styles.promoDetailText, { color: colors.onSurface }]}>
                    {formatDiscount(promo)}
                  </Text>
                </View>
                <View style={styles.promoDetailItem}>
                  <Ionicons name="calendar-outline" size={16} color={colors.primaryContainer} />
                  <Text style={[styles.promoDetailText, { color: colors.onSurface }]}>
                    {t('admin.promotions.valid', {
                      date: new Date(promo.validUntil).toLocaleDateString('id-ID'),
                    })}
                  </Text>
                </View>
              </View>

              <View style={[styles.promoActions, { borderTopColor: colors.outlineVariant }]}>
                <TouchableOpacity
                  style={[styles.actionButton, { backgroundColor: `${colors.primaryContainer}20` }]}
                  onPress={() => handleEdit(promo)}
                >
                  <Ionicons name="create-outline" size={20} color={colors.primaryContainer} />
                  <Text style={[styles.editButtonText, { color: colors.primaryContainer }]}>
                    {t('admin.promotions.edit')}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.actionButton, { backgroundColor: `${colors.error}18` }]}
                  onPress={() => handleDelete(promo)}
                >
                  <Ionicons name="trash-outline" size={20} color={colors.error} />
                  <Text style={[styles.deleteButtonText, { color: colors.error }]}>
                    {t('admin.promotions.delete')}
                  </Text>
                </TouchableOpacity>
              </View>
            </ClayCard>
          ))}

          {filteredPromotions.length === 0 && (
            <View style={styles.emptyState}>
              <Ionicons name="pricetag-outline" size={64} color={colors.muted} />
              <Text style={[styles.emptyText, { color: colors.onSurfaceVariant }]}>
                {searchQuery ? t('admin.promotions.notFound') : t('admin.promotions.empty')}
              </Text>
            </View>
          )}
        </ScrollView>
      )}

      <Modal visible={showModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View
            style={[
              styles.modalContent,
              { backgroundColor: colors.card, borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl },
            ]}
          >
            <View style={[styles.modalHeader, { borderBottomColor: colors.outlineVariant }]}>
              <Text
                style={[
                  styles.modalTitle,
                  { color: colors.onSurface, fontSize: typography.title.fontSize },
                ]}
              >
                {editMode ? t('admin.promotions.editTitle') : t('admin.promotions.addTitle')}
              </Text>
              <TouchableOpacity onPress={() => setShowModal(false)}>
                <Ionicons name="close" size={28} color={colors.onSurface} />
              </TouchableOpacity>
            </View>

            <ScrollView
              style={styles.modalBody}
              contentContainerStyle={{ padding: spacing.screenPadding }}
              showsVerticalScrollIndicator={false}
            >
              <Text style={[styles.label, { color: colors.onSurface, fontSize: typography.caption.fontSize }]}>
                {t('admin.promotions.titleLabel')} *
              </Text>
              <ClayInput
                value={formTitle}
                onChangeText={setFormTitle}
                placeholder={t('admin.promotions.titlePlaceholder')}
              />

              <Text style={[styles.label, { color: colors.onSurface, fontSize: typography.caption.fontSize }]}>
                {t('admin.promotions.descLabel')} *
              </Text>
              <View
                style={[
                  styles.textAreaWrapper,
                  {
                    backgroundColor: colors.input,
                    borderColor: colors.inputBorder,
                    borderRadius: radius.lg,
                  },
                ]}
              >
                <TextInput
                  style={[styles.textArea, { color: colors.onSurface, fontSize: typography.body.fontSize }]}
                  value={formDescription}
                  onChangeText={setFormDescription}
                  placeholder={t('admin.promotions.descPlaceholder')}
                  placeholderTextColor={colors.muted}
                  multiline
                  numberOfLines={3}
                />
              </View>

              <Text style={[styles.label, { color: colors.onSurface, fontSize: typography.caption.fontSize }]}>
                {t('admin.promotions.discountType')} *
              </Text>
              <View style={styles.radioGroup}>
                <TouchableOpacity
                  style={styles.radioOption}
                  onPress={() => setFormDiscountType('percentage')}
                >
                  <Ionicons
                    name={formDiscountType === 'percentage' ? 'radio-button-on' : 'radio-button-off'}
                    size={24}
                    color={colors.primaryContainer}
                  />
                  <Text style={[styles.radioLabel, { color: colors.onSurface }]}>
                    {t('admin.promotions.percentage')}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.radioOption} onPress={() => setFormDiscountType('fixed')}>
                  <Ionicons
                    name={formDiscountType === 'fixed' ? 'radio-button-on' : 'radio-button-off'}
                    size={24}
                    color={colors.primaryContainer}
                  />
                  <Text style={[styles.radioLabel, { color: colors.onSurface }]}>
                    {t('admin.promotions.fixed')}
                  </Text>
                </TouchableOpacity>
              </View>

              <Text style={[styles.label, { color: colors.onSurface, fontSize: typography.caption.fontSize }]}>
                {t('admin.promotions.discountValue')} * ({formDiscountType === 'percentage' ? '%' : t('common.currency')})
              </Text>
              <ClayInput
                value={formDiscount}
                onChangeText={setFormDiscount}
                placeholder={formDiscountType === 'percentage' ? '50' : '10000'}
                keyboardType="numeric"
              />

              <Text style={[styles.label, { color: colors.onSurface, fontSize: typography.caption.fontSize }]}>
                {t('admin.promotions.codeLabel')} *
              </Text>
              <ClayInput
                value={formCode}
                onChangeText={(text) => setFormCode(text.toUpperCase())}
                placeholder="PROMO2025"
                autoCapitalize="characters"
              />

              <Text style={[styles.label, { color: colors.onSurface, fontSize: typography.caption.fontSize }]}>
                {t('admin.promotions.validUntil')} *
              </Text>
              <ClayInput
                value={formValidUntil}
                onChangeText={setFormValidUntil}
                placeholder="2025-12-31"
              />
            </ScrollView>

            <View style={[styles.modalFooter, { borderTopColor: colors.outlineVariant, padding: spacing.screenPadding }]}>
              <ClayButton
                label={t('common.cancel')}
                onPress={() => setShowModal(false)}
                variant="outline"
                style={styles.modalButton}
              />
              <ClayButton
                label={editMode ? t('admin.promotions.update') : t('admin.promotions.save')}
                onPress={handleSave}
                variant="primary"
                style={styles.modalButton}
              />
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  addButton: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchWrapper: {},
  scrollView: {
    flex: 1,
  },
  statsCard: {
    flexDirection: 'row',
    padding: 20,
    marginBottom: 16,
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontWeight: '700',
  },
  statLabel: {
    fontSize: 13,
    marginTop: 4,
  },
  promoCard: {
    padding: 16,
    marginBottom: 12,
  },
  promoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  promoLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  promoIcon: {
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  promoInfo: {
    flex: 1,
  },
  promoTitle: {
    fontWeight: '600',
    marginBottom: 4,
  },
  promoCode: {
    fontSize: 13,
  },
  toggleButton: {
    padding: 4,
  },
  promoDescription: {
    fontSize: 14,
    marginBottom: 12,
    lineHeight: 20,
  },
  promoDetails: {
    flexDirection: 'row',
    marginBottom: 12,
    flexWrap: 'wrap',
    gap: 12,
  },
  promoDetailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  promoDetailText: {
    fontSize: 13,
    marginLeft: 4,
  },
  promoActions: {
    flexDirection: 'row',
    borderTopWidth: 1,
    paddingTop: 12,
    gap: 8,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 8,
  },
  editButtonText: {
    marginLeft: 4,
    fontSize: 13,
    fontWeight: '600',
  },
  deleteButtonText: {
    marginLeft: 4,
    fontSize: 13,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 48,
  },
  emptyText: {
    fontSize: 16,
    marginTop: 12,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
  },
  modalTitle: {
    fontWeight: '700',
  },
  modalBody: {
    maxHeight: 500,
  },
  label: {
    fontWeight: '600',
    marginBottom: 8,
    marginTop: 4,
  },
  textAreaWrapper: {
    borderWidth: 1,
    marginBottom: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  radioGroup: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  radioOption: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 24,
  },
  radioLabel: {
    fontSize: 15,
    marginLeft: 8,
  },
  modalFooter: {
    flexDirection: 'row',
    borderTopWidth: 1,
    gap: 8,
  },
  modalButton: {
    flex: 1,
  },
});
