/**
 * MARKIR - Map Supabase promotions to UI display model
 */

import type { Promotion } from '../types/supabase';

export type PromotionCategory = 'MEMBERSHIP' | 'E-WALLET' | 'PARKING' | 'REFERRAL';

export interface DisplayPromotion {
  id: string;
  title: string;
  description: string;
  discount: string;
  validUntil: string;
  terms: string[];
  color: string;
  icon: string;
  category: PromotionCategory;
}

const PROMO_COLORS = ['#0077B6', '#F77F00', '#2ecc71', '#8B5CF6', '#F59E0B', '#00AA13'];

export function mapPromotionToDisplay(promo: Promotion, index = 0): DisplayPromotion {
  const discountLabel =
    promo.discount_type === 'percentage'
      ? `${promo.discount_value}%`
      : `Rp ${promo.discount_value.toLocaleString('id-ID')}`;

  return {
    id: promo.promotion_id.toString(),
    title: promo.title,
    description: promo.description ?? '',
    discount: discountLabel,
    validUntil: promo.valid_until
      ? new Date(promo.valid_until).toLocaleDateString('id-ID', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        })
      : '-',
    terms: [`Kode promo: ${promo.code}`],
    color: PROMO_COLORS[index % PROMO_COLORS.length],
    icon: 'pricetag',
    category: 'PARKING',
  };
}

export interface AdminPromotionListItem {
  id: string;
  title: string;
  description: string;
  discount: number;
  discountType: 'percentage' | 'fixed';
  code: string;
  validUntil: string;
  isActive: boolean;
}

export function mapPromotionToAdminItem(promo: Promotion): AdminPromotionListItem {
  return {
    id: promo.promotion_id.toString(),
    title: promo.title,
    description: promo.description ?? '',
    discount: promo.discount_value,
    discountType: promo.discount_type,
    code: promo.code,
    validUntil: promo.valid_until?.split('T')[0] || '2025-12-31',
    isActive: promo.is_active,
  };
}
