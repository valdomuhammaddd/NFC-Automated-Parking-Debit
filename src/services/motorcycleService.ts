/**
 * MARKIR - Motorcycle Registration Service (Supabase Cloud)
 */

import { supabase } from '../config/supabaseClient';
import { findProfileByName } from './profileService';
import type { Motorcycle } from '../types/supabase';

export interface RegisterMotorcycleInput {
  platNumber: string;
  brand: string;
  model?: string;
  color?: string;
  ownerName: string;
  nfcUid: string;
  jenisKendaraan?: 'Motor' | 'Mobil';
}

export interface RegisterMotorcycleResult {
  success: true;
  motorcycle: Motorcycle;
  nfcUid: string;
  ownerName: string;
  vehicleLabel: string;
}

export interface RegisterMotorcycleError {
  success: false;
  message: string;
}

export async function registerMotorcycle(
  input: RegisterMotorcycleInput
): Promise<RegisterMotorcycleResult | RegisterMotorcycleError> {
  const platNomor = input.platNumber.trim().toUpperCase();
  const nfcUid = input.nfcUid.trim();

  if (!platNomor || !input.brand.trim() || !input.ownerName.trim() || !nfcUid) {
    return { success: false, message: 'Data kendaraan belum lengkap.' };
  }

  const { data: existingTag } = await supabase
    .from('motorcycles')
    .select('nfc_uid')
    .eq('nfc_uid', nfcUid)
    .maybeSingle();

  if (existingTag) {
    return { success: false, message: 'Tag NFC sudah terdaftar pada kendaraan lain.' };
  }

  const { data: existingPlate } = await supabase
    .from('motorcycles')
    .select('plat_nomor')
    .eq('plat_nomor', platNomor)
    .maybeSingle();

  if (existingPlate) {
    return { success: false, message: 'Nomor plat sudah terdaftar.' };
  }

  let ownerProfile;

  try {
    ownerProfile = await findProfileByName(input.ownerName);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Pemilik tidak ditemukan';
    return { success: false, message };
  }

  const merk = [input.brand.trim(), input.model?.trim()].filter(Boolean).join(' ');

  const { data, error } = await supabase
    .from('motorcycles')
    .insert({
      user_id: ownerProfile.id,
      plat_nomor: platNomor,
      nfc_uid: nfcUid,
      jenis_kendaraan: input.jenisKendaraan ?? 'Motor',
      merk,
      warna: input.color?.trim() || null,
      is_active: true,
    })
    .select('*')
    .single();

  if (error || !data) {
    return {
      success: false,
      message: error?.message ?? 'Gagal menyimpan data kendaraan ke cloud.',
    };
  }

  const vehicleLabel = `${merk} - ${platNomor}`;

  return {
    success: true,
    motorcycle: data,
    nfcUid,
    ownerName: ownerProfile.full_name,
    vehicleLabel,
  };
}
