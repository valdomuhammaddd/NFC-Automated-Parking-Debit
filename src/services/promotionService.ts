/**
 * MARKIR - Promotion Service (Supabase Cloud)
 */

import { supabase } from '../config/supabaseClient';
import type { Promotion } from '../types/supabase';

export async function getPromotions(): Promise<Promotion[]> {
  const { data, error } = await supabase
    .from('promotions')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data ?? [];
}

export async function createPromotion(
  promo: Omit<Promotion, 'promotion_id' | 'created_at' | 'updated_at'>
): Promise<Promotion> {
  const { data, error } = await supabase
    .from('promotions')
    .insert(promo)
    .select('*')
    .single();

  if (error || !data) {
    throw new Error(error?.message ?? 'Gagal membuat promosi');
  }

  return data;
}

export async function updatePromotion(
  promotionId: number,
  promo: Partial<Omit<Promotion, 'promotion_id' | 'created_at' | 'updated_at'>>
): Promise<Promotion> {
  const { data, error } = await supabase
    .from('promotions')
    .update(promo)
    .eq('promotion_id', promotionId)
    .select('*')
    .single();

  if (error || !data) {
    throw new Error(error?.message ?? 'Gagal memperbarui promosi');
  }

  return data;
}

export async function deletePromotion(promotionId: number): Promise<void> {
  const { error } = await supabase
    .from('promotions')
    .delete()
    .eq('promotion_id', promotionId);

  if (error) {
    throw new Error(error.message);
  }
}
