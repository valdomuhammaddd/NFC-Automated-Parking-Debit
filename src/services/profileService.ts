/**
 * MARKIR - Profile Service (Supabase Cloud)
 */

import { supabase } from '../config/supabaseClient';
import type { Profile } from '../types/supabase';
import type { User } from '../data/types';

export function mapProfileToUser(profile: Profile): User {
  return {
    id: profile.id,
    name: profile.name,
    email: profile.email,
    phone: profile.phone ?? undefined,
    role: profile.role,
    e_wallet_balance: Number(profile.saldo_ewallet),
    balance: Number(profile.saldo_ewallet),
    membership_status: profile.membership_status === 'Free' ? 'INACTIVE' : 'ACTIVE',
  };
}

export async function fetchProfileByAuthId(authUserId: string): Promise<Profile> {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', authUserId)
    .single();

  if (error || !data) {
    throw new Error(error?.message ?? 'Profil pengguna tidak ditemukan');
  }

  return data;
}

export async function findProfileByName(ownerName: string): Promise<Profile> {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .ilike('name', ownerName.trim())
    .eq('is_active', true)
    .limit(2);

  if (error) {
    throw new Error(error.message);
  }

  if (!data || data.length === 0) {
    throw new Error('Pemilik tidak ditemukan. Pastikan nama sesuai profil terdaftar.');
  }

  if (data.length > 1) {
    throw new Error('Nama pemilik ambigu. Gunakan nama lengkap yang unik.');
  }

  return data[0];
}

// NOTE: There is intentionally no direct `updateWalletBalance` helper here.
// profiles.saldo_ewallet is protected by a DB trigger (see
// database/04_rls_policies.sql) and can only change via the
// `process_topup` / `debit_parking_retribution` RPCs — see
// src/services/walletService.ts and src/services/parkingService.ts.
