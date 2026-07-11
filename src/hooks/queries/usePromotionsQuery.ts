/**
 * MARKIR - Promotions query hook
 */

import { useQuery } from '@tanstack/react-query';
import { getPromotions } from '../../services/promotionService';
import { queryKeys } from '../../lib/queryKeys';
import type { Promotion } from '../../types/supabase';

export function usePromotionsQuery(options?: { activeOnly?: boolean }) {
  const activeOnly = options?.activeOnly ?? false;

  return useQuery<Promotion[], Error>({
    queryKey: queryKeys.promotions(),
    queryFn: getPromotions,
    select: (data) => (activeOnly ? data.filter((promo) => promo.is_active) : data),
  });
}
