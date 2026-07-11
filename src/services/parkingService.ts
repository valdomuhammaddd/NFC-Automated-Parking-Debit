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

/**
 * Maps raw Postgres/PostgREST error strings (RAISE EXCEPTION messages,
 * connection failures, JWT issues, etc.) to a user-friendly Indonesian
 * message. Never let a raw backend error string reach an Alert — it leaks
 * implementation details and confuses non-technical staff.
 *
 * Ordered by specificity: check the most specific known patterns first,
 * fall back to a generic message for anything unrecognized.
 */
function sanitizeParkingError(rawMessage: string): string {
  const message = rawMessage.toLowerCase();

  const knownPatterns: Array<{ match: string[]; friendly: string }> = [
    {
      match: ['only admin', 'petugas accounts may process'],
      friendly: 'Fitur ini hanya tersedia untuk akun petugas.',
    },
    {
      match: ['p_petugas_id must match'],
      friendly: 'Sesi Anda tidak valid. Silakan login ulang dan coba lagi.',
    },
    {
      match: ['tidak cukup', 'insufficient'],
      friendly: 'Saldo tidak cukup untuk menyelesaikan pembayaran.',
    },
    {
      match: ['belum terdaftar', 'not registered', 'not found'],
      friendly: 'Tag NFC belum terdaftar. Hubungi petugas untuk mendaftarkan kendaraan Anda.',
    },
    {
      match: ['jwt', 'expired', 'invalid token', 'not authenticated'],
      friendly: 'Sesi Anda telah berakhir. Silakan login ulang.',
    },
    {
      match: ['network', 'fetch', 'timeout', 'timed out'],
      friendly: 'Koneksi bermasalah. Periksa jaringan internet Anda dan coba lagi.',
    },
    {
      match: ['column', 'relation', 'does not exist', 'permission denied', 'rls'],
      friendly: 'Terjadi kendala pada sistem. Silakan hubungi admin MARKIR.',
    },
  ];

  for (const { match, friendly } of knownPatterns) {
    if (match.some((needle) => message.includes(needle))) {
      return friendly;
    }
  }

  return 'Gagal memproses pembayaran. Silakan coba lagi atau hubungi petugas.';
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
    if (__DEV__) {
      console.error('[parkingService] debit_parking_retribution raw error:', error.message);
    }
    throw new Error(sanitizeParkingError(error.message));
  }

  if (!isParkingPaymentResult(data)) {
    throw new Error('Respons pembayaran tidak valid dari server.');
  }

  return data;
}
