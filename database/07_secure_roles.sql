-- =====================================================
-- MARKIR — Role Escalation Lockdown
-- =====================================================
-- Run AFTER 06_schema_alignment.sql and 04_rls_policies.sql
-- (depends on public.is_admin(), defined there).
--
-- Closes the second half of the privilege-escalation hole found in the
-- pre-deployment audit: 04_rls_policies.sql's profiles_update_own
-- policy lets a user UPDATE their own row (needed for editing
-- name/phone/email), but placed NO column-level restriction on it —
-- so any authenticated user could run
--   supabase.from('profiles').update({ role_id: 1 }).eq('id', myId)
-- from their own session and grant themselves ADMIN, exactly like the
-- saldo_ewallet fraud vector protect_wallet_balance() already closes.
--
-- NOTE ON IMPLEMENTATION: the requested check —
--   current_setting('request.jwt.claims')::json->>'role' = 'admin'
-- — does NOT work for this schema. In Supabase, the JWT's top-level
-- "role" claim is the POSTGRES role (always 'authenticated' for any
-- logged-in user, 'anon' for guests) — it has nothing to do with
-- MARKIR's application-level admin/user distinction, which lives
-- exclusively in public.profiles.role_id. Gating on the JWT claim
-- would either never match (permanently locking out real admins) or
-- match every authenticated user (not locking out anyone), depending
-- on phrasing. public.is_admin() is the correct, already-audited
-- source of truth (it checks role_id = 1 for auth.uid()), so this
-- trigger uses that instead — the same pattern as
-- protect_wallet_balance().
-- =====================================================

CREATE OR REPLACE FUNCTION public.protect_role_id()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.role_id IS DISTINCT FROM OLD.role_id AND NOT public.is_admin() THEN
    RAISE EXCEPTION 'role_id can only be changed by an administrator';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

DROP TRIGGER IF EXISTS trg_protect_role_id ON public.profiles;
CREATE TRIGGER trg_protect_role_id
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.protect_role_id();

-- Sanity check after applying — should raise an exception when run as
-- a non-admin user (via PostgREST/anon+authenticated JWT), and
-- succeed when run as an existing admin:
--   update public.profiles set role_id = 1 where id = auth.uid();
