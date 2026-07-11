/**
 * MARKIR - Wallet / Top-up service (Supabase Cloud)
 *
 * Balance mutation is delegated entirely to the `process_topup`
 * Postgres RPC (see database/05_rpc_financial_functions.sql) — the
 * server locks the profile row and computes the resulting balance.
 * The client never sends or trusts a computed "newBalance"; it only
 * sends the delta and reads back the authoritative result.
 */

import { supabase } from '../config/supabaseClient';

export interface TopUpRequest {
  userId: string;
  amount: number;
  /** @deprecated kept for optimistic-UI reads only; server ignores it */
  currentBalance: number;
}

export interface TopUpResult {
  previousBalance: number;
  newBalance: number;
  amount: number;
}

interface ProcessTopUpRpcResult {
  success: boolean;
  previous_balance: number;
  new_balance: number;
  amount: number;
}

function isProcessTopUpRpcResult(data: unknown): data is ProcessTopUpRpcResult {
  if (!data || typeof data !== 'object') {
    return false;
  }

  const result = data as Record<string, unknown>;

  return (
    typeof result.success === 'boolean' &&
    typeof result.previous_balance === 'number' &&
    typeof result.new_balance === 'number' &&
    typeof result.amount === 'number'
  );
}

export async function processTopUp({ userId, amount }: TopUpRequest): Promise<TopUpResult> {
  if (amount <= 0) {
    throw new Error('Nominal top up tidak valid.');
  }

  const { data, error } = await supabase.rpc('process_topup', {
    p_user_id: userId,
    p_amount: amount,
  });

  if (error) {
    throw new Error(error.message);
  }

  if (!isProcessTopUpRpcResult(data)) {
    throw new Error('Respons top up tidak valid dari server.');
  }

  return {
    previousBalance: data.previous_balance,
    newBalance: data.new_balance,
    amount: data.amount,
  };
}
