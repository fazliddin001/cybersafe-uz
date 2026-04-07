-- ============================================================
-- CyberSafe-UZ — Database Schema Migration
-- Platform: Digital Fraud Protection for Uzbekistan
-- ============================================================

-- ─── Types ──────────────────────────────────────────────────

DROP TYPE IF EXISTS public.threat_level CASCADE;
CREATE TYPE public.threat_level AS ENUM ('safe', 'suspicious', 'danger', 'critical');

DROP TYPE IF EXISTS public.scam_type CASCADE;
CREATE TYPE public.scam_type AS ENUM (
  'fake_bank_employee', 'phishing', 'gift_fraud', 'loan_offer',
  'unknown_number', 'social_engineering', 'sms_phishing',
  'investment_fraud', 'tech_support_scam', 'safe'
);

DROP TYPE IF EXISTS public.call_status CASCADE;
CREATE TYPE public.call_status AS ENUM ('blocked', 'allowed', 'pending', 'missed');

DROP TYPE IF EXISTS public.user_role CASCADE;
CREATE TYPE public.user_role AS ENUM ('admin', 'analyst', 'user');

-- ─── Core Tables ────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  phone TEXT,
  full_name TEXT,
  avatar_url TEXT,
  role public.user_role DEFAULT 'user'::public.user_role,
  is_verified BOOLEAN DEFAULT false,
  security_score INTEGER DEFAULT 50,
  notifications_enabled BOOLEAN DEFAULT true,
  language TEXT DEFAULT 'uz',
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS public.blocked_numbers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
  phone_number TEXT NOT NULL,
  risk_level public.threat_level DEFAULT 'suspicious'::public.threat_level,
  scam_type public.scam_type DEFAULT 'unknown_number'::public.scam_type,
  blocked_by TEXT DEFAULT 'user',
  attempt_count INTEGER DEFAULT 0,
  report_count INTEGER DEFAULT 0,
  notes TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS public.call_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
  phone_number TEXT NOT NULL,
  caller_name TEXT,
  risk_level public.threat_level DEFAULT 'safe'::public.threat_level,
  scam_type public.scam_type DEFAULT 'safe'::public.scam_type,
  call_status public.call_status DEFAULT 'pending'::public.call_status,
  is_blocked BOOLEAN DEFAULT false,
  duration_seconds INTEGER,
  user_action TEXT,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS public.threat_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reporter_id UUID REFERENCES public.user_profiles(id) ON DELETE SET NULL,
  phone_number TEXT NOT NULL,
  risk_level public.threat_level DEFAULT 'suspicious'::public.threat_level,
  scam_type public.scam_type DEFAULT 'unknown_number'::public.scam_type,
  risk_score INTEGER DEFAULT 50,
  description TEXT,
  report_count INTEGER DEFAULT 1,
  attempt_count INTEGER DEFAULT 1,
  is_verified BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- ─── Indexes ────────────────────────────────────────────────

CREATE INDEX IF NOT EXISTS idx_user_profiles_id ON public.user_profiles(id);
CREATE INDEX IF NOT EXISTS idx_blocked_numbers_user_id ON public.blocked_numbers(user_id);
CREATE INDEX IF NOT EXISTS idx_blocked_numbers_phone ON public.blocked_numbers(phone_number);
CREATE INDEX IF NOT EXISTS idx_call_records_user_id ON public.call_records(user_id);
CREATE INDEX IF NOT EXISTS idx_call_records_created_at ON public.call_records(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_threat_reports_phone ON public.threat_reports(phone_number);

-- ─── Functions ──────────────────────────────────────────────

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  INSERT INTO public.user_profiles (id, phone, full_name, avatar_url, role, is_verified)
  VALUES (
    NEW.id,
    COALESCE(NEW.phone, NEW.raw_user_meta_data->>'phone', ''),
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    COALESCE(NEW.raw_user_meta_data->>'avatar_url', ''),
    COALESCE(NEW.raw_user_meta_data->>'role', 'user')::public.user_role,
    CASE WHEN NEW.phone_confirmed_at IS NOT NULL THEN true ELSE false END
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.update_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$;

-- ─── Enable RLS ─────────────────────────────────────────────

ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blocked_numbers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.call_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.threat_reports ENABLE ROW LEVEL SECURITY;

-- ─── RLS Policies ───────────────────────────────────────────

DROP POLICY IF EXISTS "users_manage_own_user_profiles" ON public.user_profiles;
CREATE POLICY "users_manage_own_user_profiles"
ON public.user_profiles FOR ALL TO authenticated
USING (id = auth.uid()) WITH CHECK (id = auth.uid());

DROP POLICY IF EXISTS "users_manage_own_blocked_numbers" ON public.blocked_numbers;
CREATE POLICY "users_manage_own_blocked_numbers"
ON public.blocked_numbers FOR ALL TO authenticated
USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

DROP POLICY IF EXISTS "users_manage_own_call_records" ON public.call_records;
CREATE POLICY "users_manage_own_call_records"
ON public.call_records FOR ALL TO authenticated
USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

DROP POLICY IF EXISTS "users_manage_own_threat_reports" ON public.threat_reports;
CREATE POLICY "users_manage_own_threat_reports"
ON public.threat_reports FOR ALL TO authenticated
USING (reporter_id = auth.uid()) WITH CHECK (reporter_id = auth.uid());

DROP POLICY IF EXISTS "public_read_threat_reports" ON public.threat_reports;
CREATE POLICY "public_read_threat_reports"
ON public.threat_reports FOR SELECT TO authenticated
USING (true);

-- ─── Triggers ───────────────────────────────────────────────

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

DROP TRIGGER IF EXISTS update_user_profiles_updated_at ON public.user_profiles;
CREATE TRIGGER update_user_profiles_updated_at
  BEFORE UPDATE ON public.user_profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

DROP TRIGGER IF EXISTS update_threat_reports_updated_at ON public.threat_reports;
CREATE TRIGGER update_threat_reports_updated_at
  BEFORE UPDATE ON public.threat_reports
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

-- ─── Demo Mock Data ─────────────────────────────────────────

DO $$
DECLARE
  demo_user_uuid UUID := gen_random_uuid();
BEGIN
  -- Create demo user in auth.users
  INSERT INTO auth.users (
    id, instance_id, aud, role, email, encrypted_password, email_confirmed_at,
    created_at, updated_at, raw_user_meta_data, raw_app_meta_data,
    is_sso_user, is_anonymous, confirmation_token, confirmation_sent_at,
    recovery_token, recovery_sent_at, email_change_token_new, email_change,
    email_change_sent_at, email_change_token_current, email_change_confirm_status,
    reauthentication_token, reauthentication_sent_at, phone, phone_change,
    phone_change_token, phone_change_sent_at
  ) VALUES (
    demo_user_uuid, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
    'demo@cybersafe.uz', crypt('Demo1234!', gen_salt('bf', 10)), now(), now(), now(),
    jsonb_build_object('full_name', 'Demo Foydalanuvchi', 'role', 'user'),
    jsonb_build_object('provider', 'email', 'providers', ARRAY['email']::TEXT[]),
    false, false, '', null, '', null, '', '', null, '', 0, '', null, null, '', '', null
  ) ON CONFLICT (id) DO NOTHING;

  -- Insert demo blocked numbers
  INSERT INTO public.blocked_numbers (user_id, phone_number, risk_level, scam_type, blocked_by, attempt_count, report_count)
  VALUES
    (demo_user_uuid, '+998901234567', 'critical'::public.threat_level, 'fake_bank_employee'::public.scam_type, 'system', 247, 189),
    (demo_user_uuid, '+998912345678', 'danger'::public.threat_level, 'phishing'::public.scam_type, 'user', 156, 98),
    (demo_user_uuid, '+998933456789', 'critical'::public.threat_level, 'gift_fraud'::public.scam_type, 'community', 312, 234),
    (demo_user_uuid, '+998944567890', 'suspicious'::public.threat_level, 'loan_offer'::public.scam_type, 'user', 89, 45)
  ON CONFLICT (id) DO NOTHING;

  -- Insert demo call records
  INSERT INTO public.call_records (user_id, phone_number, risk_level, scam_type, call_status, is_blocked)
  VALUES
    (demo_user_uuid, '+998901234567', 'critical'::public.threat_level, 'fake_bank_employee'::public.scam_type, 'blocked'::public.call_status, true),
    (demo_user_uuid, '+998912345678', 'danger'::public.threat_level, 'phishing'::public.scam_type, 'blocked'::public.call_status, true),
    (demo_user_uuid, '+998933456789', 'safe'::public.threat_level, 'safe'::public.scam_type, 'allowed'::public.call_status, false),
    (demo_user_uuid, '+998944567890', 'critical'::public.threat_level, 'gift_fraud'::public.scam_type, 'blocked'::public.call_status, true),
    (demo_user_uuid, '+998955678901', 'suspicious'::public.threat_level, 'loan_offer'::public.scam_type, 'pending'::public.call_status, false)
  ON CONFLICT (id) DO NOTHING;

  -- Insert demo threat reports
  INSERT INTO public.threat_reports (reporter_id, phone_number, risk_level, scam_type, risk_score, report_count, attempt_count, is_verified)
  VALUES
    (demo_user_uuid, '+998901234567', 'critical'::public.threat_level, 'fake_bank_employee'::public.scam_type, 87, 189, 247, true),
    (demo_user_uuid, '+998912345678', 'danger'::public.threat_level, 'phishing'::public.scam_type, 72, 98, 156, true),
    (demo_user_uuid, '+998933456789', 'critical'::public.threat_level, 'gift_fraud'::public.scam_type, 91, 234, 312, true)
  ON CONFLICT (id) DO NOTHING;

EXCEPTION
  WHEN OTHERS THEN
    RAISE NOTICE 'Mock data insertion failed: %', SQLERRM;
END $$;
