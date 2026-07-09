-- =====================================================
-- MARKIR — Row Level Security Policies
-- =====================================================
-- Run AFTER 06_schema_alignment.sql.
--
-- Production already has 4 RLS policies in place under different
-- names than this file originally used ("Users can only view their
-- own profile", "Admins/Petugas can update profiles", "Users can
-- manage their own motorcycles", "Secure transaction history
-- reading"). This version explicitly drops those exact names too, so
-- re-running this file replaces them cleanly instead of leaving
-- duplicate/overlapping policies behind.
--
-- profiles.role_id is the source of truth for RBAC (1 = ADMIN,
-- 2 = USER, confirmed against public.roles) — there is no text
-- `role` column, so is_admin() checks role_id directly.
-- =====================================================

-- ---------------------------------------------------------------
-- Helper: is_admin() — avoids recursive RLS lookups on profiles
-- ---------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role_id = 1
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE SET search_path = public;

-- =====================================================
-- PROFILES
-- =====================================================
DROP POLICY IF EXISTS "Users can only view their own profile" ON public.profiles;
DROP POLICY IF EXISTS "Admins/Petugas can update profiles" ON public.profiles;
DROP POLICY IF EXISTS profiles_select_own ON public.profiles;
DROP POLICY IF EXISTS profiles_select_admin ON public.profiles;
DROP POLICY IF EXISTS profiles_update_own ON public.profiles;
DROP POLICY IF EXISTS profiles_update_admin ON public.profiles;

CREATE POLICY profiles_select_own ON public.profiles
  FOR SELECT
  USING (id = auth.uid());

-- Admins/petugas can read every profile — required by
-- motorcycleService.findProfileByName() during vehicle registration
-- and PenagihanScreen owner lookups.
CREATE POLICY profiles_select_admin ON public.profiles
  FOR SELECT
  USING (public.is_admin());

-- A user can update their own non-financial fields.
-- saldo_ewallet mutation is blocked at the trigger level below.
CREATE POLICY profiles_update_own ON public.profiles
  FOR UPDATE
  USING (id = auth.uid())
  WITH CHECK (id = auth.uid());

CREATE POLICY profiles_update_admin ON public.profiles
  FOR UPDATE
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ---------------------------------------------------------------
-- Trigger guard: block direct writes to saldo_ewallet.
-- RPCs (process_topup, debit_parking_retribution) set a session GUC
-- flag before touching the balance; this trigger allows the change
-- ONLY when that flag is set, closing the "user tops up their own
-- wallet via a raw PATCH request" fraud vector.
-- ---------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.protect_wallet_balance()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.saldo_ewallet IS DISTINCT FROM OLD.saldo_ewallet
     AND coalesce(current_setting('markir.wallet_rpc_context', true), 'false') <> 'true' THEN
    RAISE EXCEPTION 'saldo_ewallet can only be modified via an authorized MARKIR RPC (process_topup / debit_parking_retribution)';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

DROP TRIGGER IF EXISTS trg_protect_wallet_balance ON public.profiles;
CREATE TRIGGER trg_protect_wallet_balance
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.protect_wallet_balance();

-- =====================================================
-- MOTORCYCLES
-- =====================================================
DROP POLICY IF EXISTS "Users can manage their own motorcycles" ON public.motorcycles;
DROP POLICY IF EXISTS motorcycles_select_own ON public.motorcycles;
DROP POLICY IF EXISTS motorcycles_select_admin ON public.motorcycles;
DROP POLICY IF EXISTS motorcycles_own_all ON public.motorcycles;
DROP POLICY IF EXISTS motorcycles_insert_admin ON public.motorcycles;
DROP POLICY IF EXISTS motorcycles_update_admin ON public.motorcycles;

-- Preserve the existing production behavior: a user can fully manage
-- (select/insert/update/delete) their own vehicles.
CREATE POLICY motorcycles_own_all ON public.motorcycles
  FOR ALL
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

-- Admins/petugas need broad access too: verifying duplicate nfc_uid /
-- plat_nomor and resolving owner + balance at the NFC billing
-- terminal, and RegistrasiMotorScreen registers a vehicle on behalf
-- of another user (auth.uid() = admin, user_id = customer), which the
-- "own" policy above would otherwise reject.
CREATE POLICY motorcycles_select_admin ON public.motorcycles
  FOR SELECT
  USING (public.is_admin());

CREATE POLICY motorcycles_insert_admin ON public.motorcycles
  FOR INSERT
  WITH CHECK (public.is_admin());

CREATE POLICY motorcycles_update_admin ON public.motorcycles
  FOR UPDATE
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- =====================================================
-- TRANSACTIONS
-- =====================================================
DROP POLICY IF EXISTS "Secure transaction history reading" ON public.transactions;
DROP POLICY IF EXISTS transactions_select_own ON public.transactions;
DROP POLICY IF EXISTS transactions_select_admin ON public.transactions;

CREATE POLICY transactions_select_own ON public.transactions
  FOR SELECT
  USING (user_id = auth.uid());

CREATE POLICY transactions_select_admin ON public.transactions
  FOR SELECT
  USING (public.is_admin());

-- No client-side INSERT/UPDATE/DELETE policy: every transaction row is
-- written exclusively by debit_parking_retribution() (SECURITY
-- DEFINER, bypasses RLS), so the ledger can never be forged or edited
-- from the app.

-- =====================================================
-- PROMOTIONS
-- =====================================================
DROP POLICY IF EXISTS promotions_select_all ON public.promotions;
DROP POLICY IF EXISTS promotions_write_admin ON public.promotions;

CREATE POLICY promotions_select_all ON public.promotions
  FOR SELECT
  USING (auth.role() = 'authenticated');

CREATE POLICY promotions_write_admin ON public.promotions
  FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- =====================================================
-- APP_CONFIG
-- =====================================================
DROP POLICY IF EXISTS app_config_select_all ON public.app_config;
DROP POLICY IF EXISTS app_config_write_admin ON public.app_config;

-- Must be readable by anon too: useAppConfigQuery() runs BEFORE login
-- to decide whether to show the MaintenanceScreen gate.
CREATE POLICY app_config_select_all ON public.app_config
  FOR SELECT
  USING (true);

CREATE POLICY app_config_write_admin ON public.app_config
  FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());
