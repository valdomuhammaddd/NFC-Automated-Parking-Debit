/**
 * MARKIR - Supabase Database Type Definitions
 */

export type UserRole = 'admin' | 'user';
export type PaymentStatus = 'LUNAS' | 'TERTUNGGAK' | 'PENDING';
export type MembershipTier = 'Free' | 'Silver' | 'Gold' | 'Platinum';

export interface Profile {
  id: string;
  email: string | null;
  full_name: string;
  phone: string | null;
  /** 1 = ADMIN, 2 = USER (see public.roles) — there is no text `role` column. */
  role_id: number;
  saldo_ewallet: number;
  membership_status: MembershipTier;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Motorcycle {
  motorcycle_id: number;
  user_id: string;
  plat_nomor: string;
  nfc_uid: string;
  jenis_kendaraan: 'Motor' | 'Mobil';
  merk: string | null;
  warna: string | null;
  is_active: boolean;
  registered_at: string;
  updated_at: string;
}

export interface MotorcycleWithProfile extends Motorcycle {
  profiles: Pick<Profile, 'id' | 'full_name' | 'email' | 'saldo_ewallet' | 'membership_status'>;
}

export interface Transaction {
  transaction_id: number;
  nfc_uid: string;
  user_id: string;
  petugas_id: string;
  plat_nomor: string;
  timestamp: string;
  amount_charged: number;
  status_bayar: PaymentStatus;
  initial_balance: number | null;
  final_balance: number | null;
  location: string | null;
  notes: string | null;
  created_at: string;
}

export interface Promotion {
  promotion_id: number;
  title: string;
  description: string | null;
  code: string;
  discount_type: 'percentage' | 'fixed';
  discount_value: number;
  valid_until: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface AppConfigRow {
  key: string;
  value: string;
  updated_at: string;
}

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: {
          id: string;
          email?: string | null;
          full_name: string;
          phone?: string | null;
          role_id?: number;
          saldo_ewallet?: number;
          membership_status?: MembershipTier;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          email?: string | null;
          full_name?: string;
          phone?: string | null;
          role_id?: number;
          saldo_ewallet?: number;
          membership_status?: MembershipTier;
          is_active?: boolean;
          updated_at?: string;
        };
        Relationships: [];
      };
      motorcycles: {
        Row: Motorcycle;
        Insert: {
          motorcycle_id?: number;
          user_id: string;
          plat_nomor: string;
          nfc_uid: string;
          jenis_kendaraan?: 'Motor' | 'Mobil';
          merk?: string | null;
          warna?: string | null;
          is_active?: boolean;
          registered_at?: string;
          updated_at?: string;
        };
        Update: {
          user_id?: string;
          plat_nomor?: string;
          nfc_uid?: string;
          jenis_kendaraan?: 'Motor' | 'Mobil';
          merk?: string | null;
          warna?: string | null;
          is_active?: boolean;
          updated_at?: string;
        };
        Relationships: [];
      };
      transactions: {
        Row: Transaction;
        Insert: {
          transaction_id?: number;
          nfc_uid: string;
          user_id: string;
          petugas_id: string;
          plat_nomor: string;
          timestamp?: string;
          amount_charged: number;
          status_bayar: PaymentStatus;
          initial_balance?: number | null;
          final_balance?: number | null;
          location?: string | null;
          notes?: string | null;
          created_at?: string;
        };
        Update: {
          nfc_uid?: string;
          user_id?: string;
          petugas_id?: string;
          plat_nomor?: string;
          timestamp?: string;
          amount_charged?: number;
          status_bayar?: PaymentStatus;
          initial_balance?: number | null;
          final_balance?: number | null;
          location?: string | null;
          notes?: string | null;
        };
        Relationships: [];
      };
      promotions: {
        Row: Promotion;
        Insert: {
          promotion_id?: number;
          title: string;
          description?: string | null;
          code: string;
          discount_type: 'percentage' | 'fixed';
          discount_value: number;
          valid_until?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          title?: string;
          description?: string | null;
          code?: string;
          discount_type?: 'percentage' | 'fixed';
          discount_value?: number;
          valid_until?: string | null;
          is_active?: boolean;
          updated_at?: string;
        };
        Relationships: [];
      };
      app_config: {
        Row: AppConfigRow;
        Insert: {
          key: string;
          value: string;
          updated_at?: string;
        };
        Update: {
          value?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
