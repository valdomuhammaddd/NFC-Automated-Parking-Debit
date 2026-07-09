/**
 * MARKIR - NFC Parking Payment Service (Supabase RPC)
 * Delegates atomic debit + transaction logic to PostgreSQL function.
 */

import { supabase } from '../config/supabaseClient';
import { getCachedAppConfig, getParkingTariff } from './configService';

export { getParkingTariff, getCachedAppConfig };
/** @deprecated Use getParkingTariff() or useAppConfig().config.parking_tariff */
export const PARKING_TARIFF = getCachedAppConfig().parking_tariff;

/** 'GAGAL' = tag not registered / owner profile missing (see debit_parking_retribution RPC). */
export type ParkingPaymentStatus = 'LUNAS' | 'TERTUNGGAK' | 'GAGAL';

export interface ParkingPaymentResult {
  success: boolean;
  status: ParkingPaymentStatus;
  balance: number;
  message?: string;
}

function isParkingPaymentResult(data: unknown): data is ParkingPaymentResult {
  if (!data || typeof data !== 'object') {
    return false;
  }

  const result = data as Record<string, unknown>;

  return (
    typeof result.success === 'boolean' &&
    (result.status === 'LUNAS' || result.status === 'TERTUNGGAK' || result.status === 'GAGAL') &&
    typeof result.balance === 'number'
  );
}

export async function processParkingPayment(
  nfcUid: string,
  tariff: number = getParkingTariff(),
  petugasId: string
): Promise<ParkingPaymentResult> {
  const trimmedUid = nfcUid.trim();

  if (!trimmedUid) {
    return {
      success: false,
      status: 'GAGAL',
      balance: 0,
      message: 'Tag Belum Terdaftar',
    };
  }

  const { data, error } = await supabase.rpc('debit_parking_retribution', {
    p_nfc_uid: trimmedUid,
    p_tariff: tariff,
    p_petugas_id: petugasId,
  });

  if (error) {
    throw new Error(error.message);
  }

  if (!isParkingPaymentResult(data)) {
    throw new Error('Respons pembayaran tidak valid dari server.');
  }

  return data;
}
