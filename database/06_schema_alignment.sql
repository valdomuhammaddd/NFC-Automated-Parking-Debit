-- =====================================================
-- MARKIR — Production Schema Alignment (additive, idempotent)
-- =====================================================
-- Verified against the live "NFC-Automated-Parking-Debit" Supabase
-- project on 2026-07-09. The deployed debit_parking_retribution() RPC
-- and handle_new_user() trigger already reference columns that do not
-- exist on the live tables — meaning right now, in production:
--   - New user signup is broken (handle_new_user inserts into
--     profiles.name/role/email, but those columns don't exist).
--   - Parking payment is broken (debit_parking_retribution updates
--     profiles.updated_at and inserts transactions.user_id /
--     initial_balance / final_balance — none of which exist).
--
-- This migration ONLY ADDS columns (IF NOT EXISTS) and backfills them
-- from existing data. Nothing is dropped, renamed, or made NOT NULL.
-- Safe to run against the 50 existing profiles/motorcycles/
-- transactions rows.
--
-- Run this BEFORE 04_rls_policies.sql and 05_rpc_financial_functions.sql.
-- =====================================================

-- ---------------------------------------------------------------
-- PROFILES — currently: id, full_name, saldo_ewallet, role_id, created_at
-- (role stays as role_id; roles.role_id 1 = ADMIN, 2 = USER — confirmed)
-- ---------------------------------------------------------------
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS email TEXT,
  ADD COLUMN IF NOT EXISTS phone TEXT,
  ADD COLUMN IF NOT EXISTS membership_status TEXT NOT NULL DEFAULT 'Free',
  ADD COLUMN IF NOT EXISTS is_active BOOLEAN NOT NULL DEFAULT TRUE,
  ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

ALTER TABLE public.profiles DROP CONSTRAINT IF EXISTS profiles_membership_status_check;
ALTER TABLE public.profiles
  ADD CONSTRAINT profiles_membership_status_check
  CHECK (membership_status IN ('Free', 'Silver', 'Gold', 'Platinum'));

-- Backfill email from auth.users (source of truth for login email).
UPDATE public.profiles p
SET email = u.email
FROM auth.users u
WHERE p.id = u.id AND p.email IS NULL;

UPDATE public.profiles SET updated_at = created_at WHERE updated_at IS NULL;

-- ---------------------------------------------------------------
-- MOTORCYCLES — currently: motorcycle_id, user_id, plat_nomor, nfc_uid,
-- jenis_kendaraan, created_at
-- ---------------------------------------------------------------
ALTER TABLE public.motorcycles
  ADD COLUMN IF NOT EXISTS merk TEXT,
  ADD COLUMN IF NOT EXISTS warna TEXT,
  ADD COLUMN IF NOT EXISTS is_active BOOLEAN NOT NULL DEFAULT TRUE,
  ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

UPDATE public.motorcycles SET updated_at = created_at WHERE updated_at IS NULL;

-- ---------------------------------------------------------------
-- TRANSACTIONS — currently: transaction_id, nfc_uid, petugas_id,
-- amount_charged, status_bayar, timestamp
-- ---------------------------------------------------------------
ALTER TABLE public.transactions
  ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES public.profiles(id) ON DELETE RESTRICT,
  ADD COLUMN IF NOT EXISTS plat_nomor VARCHAR(15),
  ADD COLUMN IF NOT EXISTS initial_balance NUMERIC(10, 2),
  ADD COLUMN IF NOT EXISTS final_balance NUMERIC(10, 2),
  ADD COLUMN IF NOT EXISTS location TEXT,
  ADD COLUMN IF NOT EXISTS notes TEXT,
  ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

-- Best-effort backfill for the 50 existing rows via the CURRENT
-- motorcycle -> owner mapping (accurate as long as nfc_uid ownership
-- hasn't changed since those transactions were recorded).
UPDATE public.transactions t
SET user_id = m.user_id,
    plat_nomor = m.plat_nomor
FROM public.motorcycles m
WHERE t.nfc_uid = m.nfc_uid AND t.user_id IS NULL;

UPDATE public.transactions SET created_at = "timestamp" WHERE created_at IS NULL;

-- Run this after migrating and confirm 0 rows before ever adding a
-- NOT NULL constraint on transactions.user_id:
--   select transaction_id, nfc_uid from public.transactions where user_id is null;

-- ---------------------------------------------------------------
-- PROMOTIONS — does not exist yet on this project.
-- ---------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.promotions (
  promotion_id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  code TEXT UNIQUE NOT NULL,
  discount_type TEXT NOT NULL CHECK (discount_type IN ('percentage', 'fixed')),
  discount_value NUMERIC(10, 2) NOT NULL CHECK (discount_value > 0),
  valid_until TIMESTAMPTZ,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
-- public.rls_auto_enable() event trigger already enables RLS on any
-- newly created public table, but making it explicit here is cheap
-- insurance if that trigger is ever removed.
ALTER TABLE public.promotions ENABLE ROW LEVEL SECURITY;

-- ---------------------------------------------------------------
-- FIX handle_new_user(): currently inserts into profiles.name/role,
-- which don't exist — every new signup is failing right now. Point it
-- at the real columns (full_name, role_id) instead.
--
-- SECURITY: role_id is ALWAYS hardcoded to 2 (USER) here. Do NOT read
-- NEW.raw_user_meta_data->>'role' — that JSON blob is fully
-- client-controlled by whoever calls supabase.auth.signUp() (it ships
-- with the public anon key), so trusting it let any caller
-- self-register as role_id 1 (ADMIN). Public self-service signup can
-- only ever produce USER accounts; promote to ADMIN exclusively via
-- an authenticated admin action (see 07_secure_roles.sql).
-- ---------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, phone, role_id)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1)),
    NEW.raw_user_meta_data->>'phone',
    2
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Trigger itself is unchanged (already attached to auth.users), but
-- re-assert it defensively in case it was ever dropped.
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
