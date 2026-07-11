-- =====================================================
-- MARKIR — Seed a Petugas (Admin) Account
-- =====================================================
-- Run this directly in the Supabase SQL Editor (Dashboard → SQL Editor).
-- Safe to run AFTER 06_schema_alignment.sql and 07_secure_roles.sql.
--
-- WHY RAW SQL INSTEAD OF THE APP'S REGISTER SCREEN:
-- RegisterScreen.tsx / handle_new_user() now ALWAYS assigns role_id = 2
-- (USER) on signup — that's an intentional security fix (see
-- 06_schema_alignment.sql), so there is no in-app way to create a
-- petugas/admin account anymore. This script creates the auth user
-- directly and then promotes it, all in one transaction.
--
-- CAVEAT: Supabase does not officially support writing directly into the
-- `auth` schema — its internal columns can change between platform
-- versions. This mirrors the exact shape `supabase.auth.signUp()`
-- produces today and is a widely-used seeding pattern, but if any
-- INSERT below errors on a missing/renamed column, the guaranteed-safe
-- fallback is: Supabase Dashboard → Authentication → Users → "Add user"
-- (creates the auth.users/auth.identities rows for you), then just run
-- the "PROMOTE TO PETUGAS" block at the bottom of this file.
--
-- If you get `function extensions.crypt(...) does not exist`: pgcrypto
-- is installed in a different schema on your project — just remove the
-- `extensions.` prefix from the two calls below (plain `crypt(...)` /
-- `gen_salt(...)`) and re-run.
--
-- If the script runs with no error but the app then says "Invalid
-- credentials" on login: GoTrue's login query filters on
-- `is_anonymous = false`, and that column defaults to NULL (not false)
-- when omitted from a raw INSERT — NULL never matches `= false`, so the
-- row becomes invisible to login even though the row and password hash
-- are both correct. `is_anonymous` is set explicitly below to avoid
-- this. If you already ran an earlier version of this script without
-- that line, don't recreate the user — just run this one-line patch:
--   UPDATE auth.users SET is_anonymous = false WHERE email = 'petugas@markir.com';
--
-- IDEMPOTENT: this script is now safe to re-run. If auth.users already
-- has a row for v_email (e.g. a previous run already succeeded, or
-- failed partway through after the INSERT but before the promotion),
-- it reuses that existing user's id instead of erroring on
-- "duplicate key value violates unique constraint users_email_partial_key"
-- and just re-applies the password/confirmation/role_id fix-ups.
-- =====================================================

-- ---------------------------------------------------------------
-- EDIT THESE THREE VALUES BEFORE RUNNING
-- ---------------------------------------------------------------
DO $$
DECLARE
  v_email      TEXT := 'petugas@markir.com';
  v_password   TEXT := 'Petugas@123';
  v_full_name  TEXT := 'Petugas MARKIR';
  v_user_id    UUID;
  v_existing   UUID;
BEGIN
  SELECT id INTO v_existing FROM auth.users WHERE email = v_email;

  IF v_existing IS NOT NULL THEN
    -- Already provisioned by a previous run — reuse the same id and
    -- just re-sync the fields this script cares about (password,
    -- confirmation, is_anonymous) in case an earlier run errored out
    -- before finishing.
    v_user_id := v_existing;

    UPDATE auth.users
    SET encrypted_password = extensions.crypt(v_password, extensions.gen_salt('bf', 10)),
        email_confirmed_at = COALESCE(email_confirmed_at, NOW()),
        is_anonymous = false,
        updated_at = NOW()
    WHERE id = v_user_id;

    RAISE NOTICE 'auth.users row for % already existed (id: %) — reused it.', v_email, v_user_id;
  ELSE
    v_user_id := gen_random_uuid();

    -- 1. Create the Supabase Auth user (email already confirmed, no
    -- verification email needed since this is a staff account you're
    -- provisioning yourself).
    INSERT INTO auth.users (
      instance_id,
      id,
      aud,
      role,
      email,
      encrypted_password,
      email_confirmed_at,
      raw_app_meta_data,
      raw_user_meta_data,
      created_at,
      updated_at,
      confirmation_token,
      recovery_token,
      email_change_token_new,
      email_change,
      is_anonymous
    ) VALUES (
      '00000000-0000-0000-0000-000000000000',
      v_user_id,
      'authenticated',
      'authenticated',
      v_email,
      extensions.crypt(v_password, extensions.gen_salt('bf', 10)),
      NOW(),
      '{"provider":"email","providers":["email"]}'::jsonb,
      jsonb_build_object('name', v_full_name),
      NOW(),
      NOW(),
      '',
      '',
      '',
      '',
      false
    );

    -- 2. Create the matching identity row (what supabase.auth.signUp()
    -- creates for the 'email' provider).
    INSERT INTO auth.identities (
      id,
      provider_id,
      user_id,
      identity_data,
      provider,
      last_sign_in_at,
      created_at,
      updated_at
    ) VALUES (
      gen_random_uuid(),
      v_user_id::text,
      v_user_id,
      jsonb_build_object('sub', v_user_id::text, 'email', v_email),
      'email',
      NOW(),
      NOW(),
      NOW()
    );

    -- The on_auth_user_created trigger fires automatically here and
    -- inserts the matching public.profiles row with role_id = 2 (USER).
  END IF;

  -- Defensive fallback: if auth.users exists but public.profiles
  -- doesn't (e.g. a previous run's trigger failed, or the row was
  -- created via Dashboard -> Authentication -> Users, which does NOT
  -- fire on_auth_user_created), create the profile manually so the
  -- promotion step below has a row to update.
  IF NOT EXISTS (SELECT 1 FROM public.profiles WHERE id = v_user_id) THEN
    INSERT INTO public.profiles (id, email, full_name, role_id)
    VALUES (v_user_id, v_email, v_full_name, 2);
  END IF;

  -- 3. Promote to petugas/admin (role_id = 1). Only disable our OWN
  -- trigger by name (never `TRIGGER ALL` — that also targets Postgres's
  -- internal foreign-key constraint triggers, which even the `postgres`
  -- role in Supabase's SQL Editor is not allowed to touch). This is a
  -- no-op if 07_secure_roles.sql hasn't been run yet (trigger doesn't
  -- exist), and bypasses it exactly once if it has (there's no admin yet
  -- to satisfy is_admin(), so this bootstrap step must skip the guard).
  IF EXISTS (
    SELECT 1 FROM pg_trigger
    WHERE tgname = 'trg_protect_role_id' AND tgrelid = 'public.profiles'::regclass
  ) THEN
    ALTER TABLE public.profiles DISABLE TRIGGER trg_protect_role_id;
  END IF;

  UPDATE public.profiles SET role_id = 1 WHERE id = v_user_id;

  IF EXISTS (
    SELECT 1 FROM pg_trigger
    WHERE tgname = 'trg_protect_role_id' AND tgrelid = 'public.profiles'::regclass
  ) THEN
    ALTER TABLE public.profiles ENABLE TRIGGER trg_protect_role_id;
  END IF;

  RAISE NOTICE 'Petugas account created: % (id: %)', v_email, v_user_id;
END $$;

-- ---------------------------------------------------------------
-- Verify — should show role_id = 1
-- ---------------------------------------------------------------
SELECT id, email, full_name, role_id, is_active
FROM public.profiles
WHERE email = 'petugas@markir.com';

-- =====================================================
-- PROMOTE TO PETUGAS (standalone) — use this block on its own if you
-- created the user via Dashboard → Authentication → Users → "Add user"
-- instead of the DO block above. Comment out the two ALTER TABLE lines
-- if 07_secure_roles.sql has never been run on this project (the
-- trigger won't exist yet, so they'd error).
-- =====================================================
-- ALTER TABLE public.profiles DISABLE TRIGGER trg_protect_role_id;
-- UPDATE public.profiles SET role_id = 1 WHERE email = 'petugas@markir.com';
-- ALTER TABLE public.profiles ENABLE TRIGGER trg_protect_role_id;
