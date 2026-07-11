/**
 * MARKIR - Parking payment mutation with optimistic cache updates
 */

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { useAppDispatch } from '../../redux/hooks';
import { updateUserBalance } from '../../redux/slices/authSlice_api';
import { updateBalance, deductBalance } from '../../redux/slices/userSlice';
import {
  processParkingPayment,
  type ParkingPaymentResult,
} from '../../services/parkingService';
import { queryKeys } from '../../lib/queryKeys';
import { useToast } from '../../providers/ToastProvider';
import type { Profile } from '../../types/supabase';

export interface ParkingPaymentVariables {
  nfcUid: string;
  tariff: number;
  petugasId: string;
  /** When set, optimistically debits this user's profile cache (self-payment flows). */
  optimisticUserId?: string;
}

interface ParkingPaymentContext {
  previousProfile?: Profile;
  optimisticUserId?: string;
  previousBalance?: number;
}

export function useParkingPaymentMutation() {
  const queryClient = useQueryClient();
  const dispatch = useAppDispatch();
  const { showToast } = useToast();
  const { t } = useTranslation();

  return useMutation<ParkingPaymentResult, Error, ParkingPaymentVariables, ParkingPaymentContext>({
    mutationFn: ({ nfcUid, tariff, petugasId }) =>
      processParkingPayment(nfcUid, tariff, petugasId),
    onMutate: async (variables) => {
      const { optimisticUserId, tariff } = variables;

      if (!optimisticUserId) {
        return {};
      }

      const profileKey = queryKeys.profile(optimisticUserId);
      await queryClient.cancelQueries({ queryKey: profileKey });

      const previousProfile = queryClient.getQueryData<Profile>(profileKey);
      const previousBalance = previousProfile?.saldo_ewallet;

      if (previousProfile && previousProfile.saldo_ewallet >= tariff) {
        const optimisticBalance = previousProfile.saldo_ewallet - tariff;
        queryClient.setQueryData<Profile>(profileKey, {
          ...previousProfile,
          saldo_ewallet: optimisticBalance,
        });
        dispatch(updateUserBalance(optimisticBalance));
        dispatch(deductBalance(tariff));
      }

      return { previousProfile, optimisticUserId, previousBalance };
    },
    onError: (error, variables, context) => {
      if (context?.optimisticUserId && context.previousProfile) {
        const profileKey = queryKeys.profile(context.optimisticUserId);
        queryClient.setQueryData(profileKey, context.previousProfile);

        if (typeof context.previousBalance === 'number') {
          dispatch(updateUserBalance(context.previousBalance));
          dispatch(updateBalance(context.previousBalance));
        }
      }

      const message = error.message || t('toast.paymentFailed');
      showToast(message, 'error');
    },
    onSuccess: (result, variables) => {
      if (variables.optimisticUserId && result.status === 'LUNAS') {
        dispatch(updateUserBalance(result.balance));
        dispatch(updateBalance(result.balance));
        queryClient.setQueryData<Profile>(queryKeys.profile(variables.optimisticUserId), (current) =>
          current ? { ...current, saldo_ewallet: result.balance } : current
        );
      }
    },
    onSettled: (_data, _error, variables) => {
      if (variables.optimisticUserId) {
        void queryClient.invalidateQueries({
          queryKey: queryKeys.profile(variables.optimisticUserId),
        });
        void queryClient.invalidateQueries({
          queryKey: queryKeys.transactions(variables.optimisticUserId),
        });
      }

      // petugasId is always present (unlike optimisticUserId, which is only
      // set for self-pay flows) — the petugas's own dashboard/recent
      // transactions list must refresh immediately after every scan,
      // regardless of whose balance was debited.
      void queryClient.invalidateQueries({
        queryKey: queryKeys.adminDashboard(variables.petugasId),
      });
    },
  });
}
