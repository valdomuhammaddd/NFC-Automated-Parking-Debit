/**
 * MARKIR - Transaction history query hook
 */

import { useQuery } from '@tanstack/react-query';
import { fetchUserTransactions } from '../../services/transactionService';
import { queryKeys } from '../../lib/queryKeys';
import type { HistoryTransaction } from '../../services/transactionService';

export function useTransactionHistoryQuery(userId: string | undefined) {
  return useQuery<HistoryTransaction[], Error>({
    queryKey: queryKeys.transactions(userId ?? 'anonymous'),
    queryFn: () => {
      if (!userId) {
        throw new Error('User ID required');
      }
      return fetchUserTransactions(userId);
    },
    enabled: Boolean(userId),
  });
}
