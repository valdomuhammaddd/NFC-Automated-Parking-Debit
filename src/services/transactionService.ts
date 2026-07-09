/**
 * MARKIR - Transaction history service (Supabase Cloud)
 */

import { supabase } from '../config/supabaseClient';
import type { Transaction } from '../types/supabase';

export type HistoryDisplayStatus = 'PAID' | 'UNPAID' | 'FREE';

export interface HistoryTransaction {
  id: string;
  date: string;
  time: string;
  location: string;
  duration: string;
  amount: number;
  status: HistoryDisplayStatus;
  vehicleType: string;
  paymentMethod: string;
}

function mapPaymentStatus(status: Transaction['status_bayar']): HistoryDisplayStatus {
  if (status === 'LUNAS') {
    return 'PAID';
  }
  if (status === 'TERTUNGGAK') {
    return 'UNPAID';
  }
  return 'UNPAID';
}

export function mapTransactionToHistoryItem(tx: Transaction): HistoryTransaction {
  const timestamp = new Date(tx.timestamp || tx.created_at);
  const dateFormatter = new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
  const timeFormatter = new Intl.DateTimeFormat('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
  });

  return {
    id: tx.transaction_id.toString(),
    date: dateFormatter.format(timestamp),
    time: timeFormatter.format(timestamp),
    location: tx.location ?? 'Parkir MARKIR',
    duration: '—',
    amount: Number(tx.amount_charged),
    status: tx.amount_charged === 0 ? 'FREE' : mapPaymentStatus(tx.status_bayar),
    vehicleType: 'Motor',
    paymentMethod: 'NFC',
  };
}

export async function fetchPetugasTodayTransactions(petugasId: string): Promise<Transaction[]> {
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);

  const { data, error } = await supabase
    .from('transactions')
    .select('*')
    .eq('petugas_id', petugasId)
    .gte('timestamp', startOfDay.toISOString())
    .order('timestamp', { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data ?? [];
}

export async function fetchUserTransactions(userId: string): Promise<HistoryTransaction[]> {
  const { data, error } = await supabase
    .from('transactions')
    .select('*')
    .eq('user_id', userId)
    .order('timestamp', { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []).map(mapTransactionToHistoryItem);
}
