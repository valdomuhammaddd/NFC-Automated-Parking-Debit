-- MARKIR Supabase Cloud Schema
-- Run in Supabase SQL Editor after creating your project.

-- Profiles (extends auth.users for RBAC + wallet)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  phone TEXT,
  role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('admin', 'user')),
  saldo_ewallet NUMERIC(10, 2) NOT NULL DEFAULT 0 CHECK (saldo_ewallet >= 0),
  membership_status TEXT NOT NULL DEFAULT 'Free' CHECK (membership_status IN ('Free', 'Silver', 'Gold', 'Platinum')),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.motorcycles (
  motorcycle_id BIGSERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  plat_nomor VARCHAR(15) UNIQUE NOT NULL,
  nfc_uid VARCHAR(50) UNIQUE NOT NULL,
  jenis_kendaraan TEXT NOT NULL DEFAULT 'Motor' CHECK (jenis_kendaraan IN ('Motor', 'Mobil')),
  merk TEXT,
  warna TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  registered_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.transactions (
  transaction_id BIGSERIAL PRIMARY KEY,
  nfc_uid VARCHAR(50) NOT NULL REFERENCES public.motorcycles(nfc_uid) ON DELETE RESTRICT,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE RESTRICT,
  petugas_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE RESTRICT,
  plat_nomor VARCHAR(15) NOT NULL,
  timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  amount_charged NUMERIC(10, 2) NOT NULL CHECK (amount_charged >= 0),
  status_bayar TEXT NOT NULL CHECK (status_bayar IN ('LUNAS', 'TERTUNGGAK', 'PENDING')),
  initial_balance NUMERIC(10, 2),
  final_balance NUMERIC(10, 2),
  location TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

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

CREATE TABLE IF NOT EXISTS public.app_config (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO public.app_config (key, value) VALUES
  ('parking_tariff', '3000'),
  ('maintenance_mode', 'false'),
  ('min_topup_amount', '10000')
ON CONFLICT (key) DO NOTHING;

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, name, phone, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1)),
    NEW.raw_user_meta_data->>'phone',
    COALESCE(NEW.raw_user_meta_data->>'role', 'user')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Enable RLS (configure policies per your security model)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.motorcycles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.promotions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.app_config ENABLE ROW LEVEL SECURITY;
