/**
 * MARKIR - Admin dashboard stats query hook
 */

import { useQuery } from '@tanstack/react-query';
import { fetchPetugasTodayTransactions } from '../../services/transactionService';
import { queryKeys } from '../../lib/queryKeys';
import type { Transaction } from '../../types/supabase';

export function useAdminDashboardQuery(petugasId: string | undefined) {
  return useQuery<Transaction[], Error>({
    queryKey: queryKeys.adminDashboard(petugasId ?? 'anonymous'),
    queryFn: () => {
      if (!petugasId) {
        throw new Error('Petugas ID required');
      }
      return fetchPetugasTodayTransactions(petugasId);
    },
    enabled: Boolean(petugasId),
  });
}
