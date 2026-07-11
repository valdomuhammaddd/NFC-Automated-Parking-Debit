/**
 * MARKIR - Top-up mutation with optimistic cache updates
 */

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { useAppDispatch } from '../../redux/hooks';
import { updateBalance } from '../../redux/slices/userSlice';
import { updateUserBalance } from '../../redux/slices/authSlice_api';
import { processTopUp, type TopUpRequest, type TopUpResult } from '../../services/walletService';
import { queryKeys } from '../../lib/queryKeys';
import { useToast } from '../../providers/ToastProvider';
import type { Profile } from '../../types/supabase';

interface TopUpMutationContext {
  previousProfile: Profile | undefined;
}

export function useTopUpMutation() {
  const queryClient = useQueryClient();
  const dispatch = useAppDispatch();
  const { showToast } = useToast();
  const { t } = useTranslation();

  return useMutation<TopUpResult, Error, TopUpRequest, TopUpMutationContext>({
    mutationFn: processTopUp,
    onMutate: async (variables) => {
      const profileKey = queryKeys.profile(variables.userId);
      await queryClient.cancelQueries({ queryKey: profileKey });

      const previousProfile = queryClient.getQueryData<Profile>(profileKey);

      if (previousProfile) {
        queryClient.setQueryData<Profile>(profileKey, {
          ...previousProfile,
          saldo_ewallet: variables.currentBalance + variables.amount,
        });
      }

      const optimisticBalance = variables.currentBalance + variables.amount;
      dispatch(updateUserBalance(optimisticBalance));
      dispatch(updateBalance(optimisticBalance));

      return { previousProfile };
    },
    onError: (error, variables, context) => {
      const profileKey = queryKeys.profile(variables.userId);

      if (context?.previousProfile) {
        queryClient.setQueryData(profileKey, context.previousProfile);
        dispatch(updateUserBalance(context.previousProfile.saldo_ewallet));
        dispatch(updateBalance(context.previousProfile.saldo_ewallet));
      } else {
        dispatch(updateUserBalance(variables.currentBalance));
        dispatch(updateBalance(variables.currentBalance));
      }

      const message = error.message || t('toast.topUpFailed');
      showToast(message, 'error');
    },
    onSuccess: (result, variables) => {
      dispatch(updateUserBalance(result.newBalance));
      dispatch(updateBalance(result.newBalance));
      queryClient.setQueryData<Profile>(queryKeys.profile(variables.userId), (current) =>
        current ? { ...current, saldo_ewallet: result.newBalance } : current
      );
    },
    onSettled: (_data, _error, variables) => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.profile(variables.userId) });
    },
  });
}
