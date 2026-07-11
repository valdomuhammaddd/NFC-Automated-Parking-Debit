/**
 * MARKIR - Profile Service (Supabase Cloud)
 */

import { supabase } from '../config/supabaseClient';
import type { Profile, UserRole } from '../types/supabase';
import type { User } from '../data/types';

/** profiles.role_id: 1 = ADMIN, 2 = USER (see public.roles). There is no text `role` column. */
function roleFromRoleId(roleId: number): UserRole {
  return roleId === 1 ? 'admin' : 'user';
}

export function mapProfileToUser(profile: Profile): User {
  return {
    id: profile.id,
    name: profile.full_name,
    email: profile.email ?? '',
    phone: profile.phone ?? undefined,
    role: roleFromRoleId(profile.role_id),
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

/**
 * @deprecated Matching owners by free-text name caused relational mapping
 * errors (typos, duplicate names, "Satria" matching the wrong profile).
 * Use `findProfileByIdentifier` (email or phone — both unique per account)
 * instead. Kept only in case older callers still reference it.
 */
export async function findProfileByName(ownerName: string): Promise<Profile> {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .ilike('full_name', ownerName.trim())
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

/**
 * Resolves a user's profile by email OR phone number — both are unique
 * per account (unlike full_name), so this is the correct way to bind a
 * vehicle to a specific owner during NFC registration. Replaces the old
 * "type the owner's name" flow, which silently mismatched vehicles to
 * the wrong profile whenever two users shared a name or a name was
 * misspelled.
 */
export async function findProfileByIdentifier(identifier: string): Promise<Profile> {
  const trimmed = identifier.trim();

  if (!trimmed) {
    throw new Error('Masukkan email atau nomor telepon pemilik.');
  }

  const isPhoneLike = /^[0-9+][0-9\s-]*$/.test(trimmed);

  const query = supabase.from('profiles').select('*').eq('is_active', true);

  const { data, error } = await (
    isPhoneLike ? query.eq('phone', trimmed) : query.ilike('email', trimmed)
  ).limit(2);

  if (error) {
    throw new Error(error.message);
  }

  if (!data || data.length === 0) {
    throw new Error(
      'Pengguna tidak ditemukan. Pastikan email/nomor telepon benar dan pengguna sudah mendaftar di app MARKIR.'
    );
  }

  if (data.length > 1) {
    throw new Error('Ditemukan lebih dari satu akun. Gunakan email untuk pencarian yang lebih spesifik.');
  }

  return data[0];
}

// NOTE: There is intentionally no direct `updateWalletBalance` helper here.
// profiles.saldo_ewallet is protected by a DB trigger (see
// database/04_rls_policies.sql) and can only change via the
// `process_topup` / `debit_parking_retribution` RPCs — see
// src/services/walletService.ts and src/services/parkingService.ts.
