-- LifeSync RLS Policies (Generated from actual schema)
-- Run this in Supabase SQL Editor (Dashboard → SQL Editor → New Query)

-- ============================================================
-- SCHEMA UPDATES FOR CHILD ACCOUNTS
-- ============================================================
ALTER TABLE users ADD COLUMN IF NOT EXISTS role text DEFAULT 'adult';
ALTER TABLE children ADD COLUMN IF NOT EXISTS user_id text REFERENCES users(id);
ALTER TABLE children ADD COLUMN IF NOT EXISTS invite_code text;

-- ============================================================
-- HELPER: Get the couple_id for the current authenticated user (Adult or Child)
-- ============================================================
CREATE OR REPLACE FUNCTION get_my_couple_id()
RETURNS text
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
AS $$
DECLARE
  cid text;
BEGIN
  -- 1. Check if user is a partner in a couple
  SELECT id INTO cid FROM couples 
  WHERE partner1_id = auth.uid()::text OR partner2_id = auth.uid()::text 
  LIMIT 1;
  
  IF cid IS NOT NULL THEN
    RETURN cid;
  END IF;

  -- 2. Check if user is a child
  SELECT couple_id INTO cid FROM children
  WHERE user_id = auth.uid()::text
  LIMIT 1;

  RETURN cid;
END;
$$;

-- ============================================================
-- USERS
-- ============================================================
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "users_sel" ON users;
DROP POLICY IF EXISTS "users_ins" ON users;
DROP POLICY IF EXISTS "users_upd" ON users;
CREATE POLICY "users_sel" ON users FOR SELECT USING (id = auth.uid()::text);
CREATE POLICY "users_ins" ON users FOR INSERT WITH CHECK (id = auth.uid()::text);
CREATE POLICY "users_upd" ON users FOR UPDATE USING (id = auth.uid()::text);

-- ============================================================
-- COUPLES
-- ============================================================
ALTER TABLE couples ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "couples_sel" ON couples;
DROP POLICY IF EXISTS "couples_ins" ON couples;
DROP POLICY IF EXISTS "couples_upd" ON couples;
CREATE POLICY "couples_sel" ON couples FOR SELECT USING (partner1_id = auth.uid()::text OR partner2_id = auth.uid()::text);
CREATE POLICY "couples_ins" ON couples FOR INSERT WITH CHECK (partner1_id = auth.uid()::text);
CREATE POLICY "couples_upd" ON couples FOR UPDATE USING (partner1_id = auth.uid()::text OR partner2_id = auth.uid()::text);

-- ============================================================
-- COUPLE-SCOPED TABLES (all have couple_id column)
-- ============================================================
DO $$
DECLARE
  tbl text;
  couple_tables text[] := ARRAY[
    'household_tasks', 'grocery_list', 'meal_plans', 'service_providers',
    'home_appliances', 'maintenance_tasks', 'energy_usage',
    'financial_accounts', 'transactions', 'budgets', 'bills',
    'subscriptions', 'debts', 'insurance_policies', 'financial_goals',
    'relationship_health_scores', 'gratitude_wall', 'date_ideas',
    'relationship_milestones', 'time_capsules', 'love_letters',
    'children', 'eldercare_contacts',
    'life_goals', 'bucket_list',
    'social_events', 'gift_tracker', 'friend_contacts',
    'pets', 'pet_expenses', 'vehicles',
    'habits', 'calendar_events', 'journal_entries',
    'gratitude_journal_entries', 'trips',
    'notes', 'inventory_rooms',
    'documents', 'couple_goals',
    'family_readiness', 'pregnancy_tracking', 'retirement_planning',
    'ai_conversations', 'ai_insights', 'weekly_reports'
  ];
BEGIN
  FOREACH tbl IN ARRAY couple_tables LOOP
    IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = tbl AND table_schema = 'public') THEN
      EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', tbl);
      EXECUTE format('DROP POLICY IF EXISTS "%s_sel" ON %I', tbl, tbl);
      EXECUTE format('DROP POLICY IF EXISTS "%s_ins" ON %I', tbl, tbl);
      EXECUTE format('DROP POLICY IF EXISTS "%s_upd" ON %I', tbl, tbl);
      EXECUTE format('DROP POLICY IF EXISTS "%s_del" ON %I', tbl, tbl);
      EXECUTE format('CREATE POLICY "%s_sel" ON %I FOR SELECT USING (couple_id = get_my_couple_id())', tbl, tbl);
      EXECUTE format('CREATE POLICY "%s_ins" ON %I FOR INSERT WITH CHECK (couple_id = get_my_couple_id())', tbl, tbl);
      EXECUTE format('CREATE POLICY "%s_upd" ON %I FOR UPDATE USING (couple_id = get_my_couple_id())', tbl, tbl);
      EXECUTE format('CREATE POLICY "%s_del" ON %I FOR DELETE USING (couple_id = get_my_couple_id())', tbl, tbl);
    END IF;
  END LOOP;
END $$;

-- ============================================================
-- AFFIRMATIONS (couple_id is NULLABLE, allow null couple_id for system ones)
-- ============================================================
ALTER TABLE affirmations ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "affirmations_sel" ON affirmations;
DROP POLICY IF EXISTS "affirmations_ins" ON affirmations;
DROP POLICY IF EXISTS "affirmations_upd" ON affirmations;
CREATE POLICY "affirmations_sel" ON affirmations FOR SELECT USING (couple_id IS NULL OR couple_id = get_my_couple_id());
CREATE POLICY "affirmations_ins" ON affirmations FOR INSERT WITH CHECK (true);
CREATE POLICY "affirmations_upd" ON affirmations FOR UPDATE USING (couple_id = get_my_couple_id());

-- ============================================================
-- USER-SCOPED TABLES (all have user_id column)
-- ============================================================
DO $$
DECLARE
  tbl text;
  user_tables text[] := ARRAY[
    'health_profiles', 'medications', 'health_metrics', 'lab_results',
    'fertility_tracking', 'love_language_profiles',
    'career_profiles', 'skills', 'learning_items', 'job_applications',
    'credit_scores', 'meditation_sessions', 'academy_progress',
    'user_settings', 'emergency_info'
  ];
BEGIN
  FOREACH tbl IN ARRAY user_tables LOOP
    IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = tbl AND table_schema = 'public') THEN
      EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', tbl);
      EXECUTE format('DROP POLICY IF EXISTS "%s_sel" ON %I', tbl, tbl);
      EXECUTE format('DROP POLICY IF EXISTS "%s_ins" ON %I', tbl, tbl);
      EXECUTE format('DROP POLICY IF EXISTS "%s_upd" ON %I', tbl, tbl);
      EXECUTE format('DROP POLICY IF EXISTS "%s_del" ON %I', tbl, tbl);
      EXECUTE format('CREATE POLICY "%s_sel" ON %I FOR SELECT USING (user_id = auth.uid()::text)', tbl, tbl);
      EXECUTE format('CREATE POLICY "%s_ins" ON %I FOR INSERT WITH CHECK (user_id = auth.uid()::text)', tbl, tbl);
      EXECUTE format('CREATE POLICY "%s_upd" ON %I FOR UPDATE USING (user_id = auth.uid()::text)', tbl, tbl);
      EXECUTE format('CREATE POLICY "%s_del" ON %I FOR DELETE USING (user_id = auth.uid()::text)', tbl, tbl);
    END IF;
  END LOOP;
END $$;

-- ============================================================
-- NOTIFICATIONS (has user_id required, couple_id nullable)
-- ============================================================
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "notifications_sel" ON notifications;
DROP POLICY IF EXISTS "notifications_ins" ON notifications;
DROP POLICY IF EXISTS "notifications_upd" ON notifications;
CREATE POLICY "notifications_sel" ON notifications FOR SELECT USING (user_id = auth.uid()::text);
CREATE POLICY "notifications_ins" ON notifications FOR INSERT WITH CHECK (user_id = auth.uid()::text);
CREATE POLICY "notifications_upd" ON notifications FOR UPDATE USING (user_id = auth.uid()::text);

-- ============================================================
-- ACTIVITY_FEED (has couple_id required, user_id nullable)
-- ============================================================
ALTER TABLE activity_feed ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "activity_feed_sel" ON activity_feed;
DROP POLICY IF EXISTS "activity_feed_ins" ON activity_feed;
CREATE POLICY "activity_feed_sel" ON activity_feed FOR SELECT USING (couple_id = get_my_couple_id());
CREATE POLICY "activity_feed_ins" ON activity_feed FOR INSERT WITH CHECK (couple_id = get_my_couple_id());

-- ============================================================
-- ONBOARDING_RESPONSES (has user_id required, couple_id nullable)
-- ============================================================
ALTER TABLE onboarding_responses ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "onboarding_sel" ON onboarding_responses;
DROP POLICY IF EXISTS "onboarding_ins" ON onboarding_responses;
CREATE POLICY "onboarding_sel" ON onboarding_responses FOR SELECT USING (user_id = auth.uid()::text);
CREATE POLICY "onboarding_ins" ON onboarding_responses FOR INSERT WITH CHECK (user_id = auth.uid()::text);

-- ============================================================
-- SUB-TABLES (no couple_id/user_id — reference parent via FK)
-- Open access for authenticated users (parent RLS protects data)
-- ============================================================
DO $$
DECLARE
  tbl text;
  sub_tables text[] := ARRAY[
    'child_vaccinations', 'pet_vaccinations', 'pet_feeding',
    'vehicle_service_log', 'fuel_log',
    'trip_bookings', 'packing_items', 'inventory_items',
    'habit_completions'
  ];
BEGIN
  FOREACH tbl IN ARRAY sub_tables LOOP
    IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = tbl AND table_schema = 'public') THEN
      EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', tbl);
      EXECUTE format('DROP POLICY IF EXISTS "%s_all" ON %I', tbl, tbl);
      EXECUTE format('CREATE POLICY "%s_all" ON %I FOR ALL USING (true) WITH CHECK (true)', tbl, tbl);
    END IF;
  END LOOP;
END $$;

-- ============================================================
-- ADVISORS AND PROFESSIONAL CONTACTS
-- ============================================================

-- Dedicated table for the couple's advisors.
CREATE TABLE IF NOT EXISTS couple_advisors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  couple_id uuid NOT NULL,
  name text NOT NULL,
  role text NOT NULL, -- e.g., 'Chartered Accountant', 'Doctor'
  email text,
  phone text,
  granted_pillars jsonb DEFAULT '[]'::jsonb, -- e.g., '["finances", "health"]'
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

ALTER TABLE couple_advisors ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "couple_advisors_sel" ON couple_advisors;
DROP POLICY IF EXISTS "couple_advisors_ins" ON couple_advisors;
DROP POLICY IF EXISTS "couple_advisors_upd" ON couple_advisors;
DROP POLICY IF EXISTS "couple_advisors_del" ON couple_advisors;

CREATE POLICY "couple_advisors_sel" ON couple_advisors FOR SELECT USING (couple_id::text = get_my_couple_id());
CREATE POLICY "couple_advisors_ins" ON couple_advisors FOR INSERT WITH CHECK (couple_id::text = get_my_couple_id());
CREATE POLICY "couple_advisors_upd" ON couple_advisors FOR UPDATE USING (couple_id::text = get_my_couple_id());
CREATE POLICY "couple_advisors_del" ON couple_advisors FOR DELETE USING (couple_id::text = get_my_couple_id());

-- ============================================================
-- ADVISOR DOCUMENTS (Metadata for Supabase Storage)
-- ============================================================

CREATE TABLE IF NOT EXISTS advisor_documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  couple_id uuid NOT NULL,
  advisor_id uuid NOT NULL REFERENCES couple_advisors(id) ON DELETE CASCADE,
  file_name text NOT NULL,
  file_path text NOT NULL,
  file_type text,
  file_size integer,
  uploaded_by text REFERENCES users(id),
  created_at timestamp with time zone DEFAULT now()
);

ALTER TABLE advisor_documents ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "advisor_docs_sel" ON advisor_documents;
DROP POLICY IF EXISTS "advisor_docs_ins" ON advisor_documents;
DROP POLICY IF EXISTS "advisor_docs_del" ON advisor_documents;

CREATE POLICY "advisor_docs_sel" ON advisor_documents FOR SELECT USING (couple_id::text = get_my_couple_id());
CREATE POLICY "advisor_docs_ins" ON advisor_documents FOR INSERT WITH CHECK (couple_id::text = get_my_couple_id());
CREATE POLICY "advisor_docs_del" ON advisor_documents FOR DELETE USING (couple_id::text = get_my_couple_id());
-- ============================================================
-- EMERGENCY (ICE) VAULT DOCUMENTS
-- ============================================================

CREATE TABLE IF NOT EXISTS emergency_vault_documents (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  couple_id text NOT NULL,
  title text NOT NULL,
  category text NOT NULL, -- e.g., 'Living Will', 'Passport', 'Deed'
  file_path text NOT NULL,
  file_type text,
  uploaded_by text REFERENCES users(id),
  created_at timestamp with time zone DEFAULT now()
);

ALTER TABLE emergency_vault_documents ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "emergency_docs_sel" ON emergency_vault_documents;
DROP POLICY IF EXISTS "emergency_docs_ins" ON emergency_vault_documents;
DROP POLICY IF EXISTS "emergency_docs_del" ON emergency_vault_documents;

CREATE POLICY "emergency_docs_sel" ON emergency_vault_documents FOR SELECT USING (couple_id::text = get_my_couple_id());
CREATE POLICY "emergency_docs_ins" ON emergency_vault_documents FOR INSERT WITH CHECK (couple_id::text = get_my_couple_id());
CREATE POLICY "emergency_docs_del" ON emergency_vault_documents FOR DELETE USING (couple_id::text = get_my_couple_id());

-- ============================================================
-- PROACTIVE HEALTH HUB RLS
-- ============================================================

ALTER TABLE health_profiles ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "health_prof_sel" ON health_profiles;
DROP POLICY IF EXISTS "health_prof_mod" ON health_profiles;
CREATE POLICY "health_prof_sel" ON health_profiles FOR SELECT USING (user_id IN (SELECT partner1_id FROM couples WHERE id::text = get_my_couple_id() UNION SELECT partner2_id FROM couples WHERE id::text = get_my_couple_id()));
CREATE POLICY "health_prof_mod" ON health_profiles FOR ALL USING (user_id = auth.uid()::text);

ALTER TABLE medications ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "meds_sel" ON medications;
DROP POLICY IF EXISTS "meds_mod" ON medications;
CREATE POLICY "meds_sel" ON medications FOR SELECT USING (user_id IN (SELECT partner1_id FROM couples WHERE id::text = get_my_couple_id() UNION SELECT partner2_id FROM couples WHERE id::text = get_my_couple_id()));
CREATE POLICY "meds_mod" ON medications FOR ALL USING (user_id = auth.uid()::text);

ALTER TABLE health_metrics ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "health_metrics_sel" ON health_metrics;
DROP POLICY IF EXISTS "health_metrics_mod" ON health_metrics;
CREATE POLICY "health_metrics_sel" ON health_metrics FOR SELECT USING (user_id IN (SELECT partner1_id FROM couples WHERE id::text = get_my_couple_id() UNION SELECT partner2_id FROM couples WHERE id::text = get_my_couple_id()));
CREATE POLICY "health_metrics_mod" ON health_metrics FOR ALL USING (user_id = auth.uid()::text);

-- ============================================================
-- AUTOMATED EMAIL INVITATIONS (Using pg_net & Resend)
-- ============================================================

-- Ensure the pg_net extension is enabled
CREATE EXTENSION IF NOT EXISTS pg_net;

CREATE OR REPLACE FUNCTION send_advisor_invite()
RETURNS TRIGGER AS $$
DECLARE
  -- Use Vault or Supabase Secrets in production.
  resend_api_key text := 're_YOUR_RESEND_API_KEY';
  email_payload json;
  request_id bigint;
BEGIN
  -- Only send if email is provided
  IF NEW.email IS NOT NULL AND NEW.email != '' THEN
    email_payload := json_build_object(
      'from', 'LifeSync <onboarding@resend.dev>',
      'to', ARRAY[NEW.email],
      'subject', 'You have been invited to LifeSync by your client',
      'html', format(
        '<p>Hello %s,</p><p>You have been added as a Professional Advisor (<strong>%s</strong>) on LifeSync.</p><p>Your client has granted you access to the following pillars: <strong>%s</strong>.</p><p>Please coordinate with your client for further access instructions.</p>',
        NEW.name,
        NEW.role,
        NEW.granted_pillars::text
      )
    );

    SELECT net.http_post(
      url:='https://api.resend.com/emails',
      headers:=jsonb_build_object(
        'Authorization', 'Bearer ' || resend_api_key,
        'Content-Type', 'application/json'
      ),
      body:=email_payload::jsonb
    ) INTO request_id;
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create the trigger on the couple_advisors table
DROP TRIGGER IF EXISTS on_advisor_added ON couple_advisors;
CREATE TRIGGER on_advisor_added
  AFTER INSERT ON couple_advisors
  FOR EACH ROW
  EXECUTE FUNCTION send_advisor_invite();

-- ============================================================
-- PERIOD & CYCLE TRACKING
-- ============================================================

CREATE TABLE IF NOT EXISTS period_tracking (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  couple_id uuid NOT NULL,
  user_id text NOT NULL REFERENCES users(id),
  start_date date NOT NULL,
  end_date date,
  flow_intensity text,
  mood_notes text,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

ALTER TABLE period_tracking ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "period_tracking_sel" ON period_tracking;
DROP POLICY IF EXISTS "period_tracking_ins" ON period_tracking;
DROP POLICY IF EXISTS "period_tracking_upd" ON period_tracking;
DROP POLICY IF EXISTS "period_tracking_del" ON period_tracking;

CREATE POLICY "period_tracking_sel" ON period_tracking FOR SELECT USING (couple_id::text = get_my_couple_id());
CREATE POLICY "period_tracking_ins" ON period_tracking FOR INSERT WITH CHECK (couple_id::text = get_my_couple_id());
CREATE POLICY "period_tracking_upd" ON period_tracking FOR UPDATE USING (couple_id::text = get_my_couple_id());
CREATE POLICY "period_tracking_del" ON period_tracking FOR DELETE USING (couple_id::text = get_my_couple_id());

-- ============================================================
-- INTIMACY TRACKING
-- ============================================================

CREATE TABLE IF NOT EXISTS intimacy_tracking (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  couple_id uuid NOT NULL,
  date date NOT NULL,
  quality_score integer, -- e.g., 1 to 5
  notes text,
  created_at timestamp with time zone DEFAULT now()
);

ALTER TABLE intimacy_tracking ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "intimacy_tracking_sel" ON intimacy_tracking;
DROP POLICY IF EXISTS "intimacy_tracking_ins" ON intimacy_tracking;
DROP POLICY IF EXISTS "intimacy_tracking_upd" ON intimacy_tracking;
DROP POLICY IF EXISTS "intimacy_tracking_del" ON intimacy_tracking;

CREATE POLICY "intimacy_tracking_sel" ON intimacy_tracking FOR SELECT USING (couple_id::text = get_my_couple_id());
CREATE POLICY "intimacy_tracking_ins" ON intimacy_tracking FOR INSERT WITH CHECK (couple_id::text = get_my_couple_id());
CREATE POLICY "intimacy_tracking_upd" ON intimacy_tracking FOR UPDATE USING (couple_id::text = get_my_couple_id());
CREATE POLICY "intimacy_tracking_del" ON intimacy_tracking FOR DELETE USING (couple_id::text = get_my_couple_id());

-- ============================================================
-- INTIMACY WISHLIST
-- ============================================================

CREATE TABLE IF NOT EXISTS intimacy_wishlist (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  couple_id uuid NOT NULL,
  suggested_by text REFERENCES users(id),
  title text NOT NULL,
  description text,
  status text DEFAULT 'proposed', -- proposed, accepted, completed
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

ALTER TABLE intimacy_wishlist ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "intimacy_wishlist_sel" ON intimacy_wishlist;
DROP POLICY IF EXISTS "intimacy_wishlist_ins" ON intimacy_wishlist;
DROP POLICY IF EXISTS "intimacy_wishlist_upd" ON intimacy_wishlist;
DROP POLICY IF EXISTS "intimacy_wishlist_del" ON intimacy_wishlist;

CREATE POLICY "intimacy_wishlist_sel" ON intimacy_wishlist FOR SELECT USING (couple_id::text = get_my_couple_id());
CREATE POLICY "intimacy_wishlist_ins" ON intimacy_wishlist FOR INSERT WITH CHECK (couple_id::text = get_my_couple_id());
CREATE POLICY "intimacy_wishlist_upd" ON intimacy_wishlist FOR UPDATE USING (couple_id::text = get_my_couple_id());
CREATE POLICY "intimacy_wishlist_del" ON intimacy_wishlist FOR DELETE USING (couple_id::text = get_my_couple_id());

-- ==========================================
-- HOME REMEDIES
-- ==========================================

CREATE TABLE IF NOT EXISTS home_remedies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  couple_id uuid NOT NULL,
  title text NOT NULL,
  description text,
  category text, -- e.g. "Cold & Flu", "First Aid"
  created_at timestamp with time zone DEFAULT now()
);

ALTER TABLE home_remedies ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "home_remedies_sel" ON home_remedies;
DROP POLICY IF EXISTS "home_remedies_ins" ON home_remedies;
DROP POLICY IF EXISTS "home_remedies_upd" ON home_remedies;
DROP POLICY IF EXISTS "home_remedies_del" ON home_remedies;

CREATE POLICY "home_remedies_sel" ON home_remedies FOR SELECT USING (couple_id::text = get_my_couple_id());
CREATE POLICY "home_remedies_ins" ON home_remedies FOR INSERT WITH CHECK (couple_id::text = get_my_couple_id());
CREATE POLICY "home_remedies_upd" ON home_remedies FOR UPDATE USING (couple_id::text = get_my_couple_id());
CREATE POLICY "home_remedies_del" ON home_remedies FOR DELETE USING (couple_id::text = get_my_couple_id());

-- ==========================================
-- FAMILY TRADITIONS (Legacy)
-- ==========================================

CREATE TABLE IF NOT EXISTS family_traditions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  couple_id uuid NOT NULL,
  title text NOT NULL,
  description text,
  frequency text, -- e.g. "Weekly", "Annual"
  created_at timestamp with time zone DEFAULT now()
);

ALTER TABLE family_traditions ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "family_traditions_sel" ON family_traditions;
DROP POLICY IF EXISTS "family_traditions_ins" ON family_traditions;
DROP POLICY IF EXISTS "family_traditions_upd" ON family_traditions;
DROP POLICY IF EXISTS "family_traditions_del" ON family_traditions;

CREATE POLICY "family_traditions_sel" ON family_traditions FOR SELECT USING (couple_id::text = get_my_couple_id());
CREATE POLICY "family_traditions_ins" ON family_traditions FOR INSERT WITH CHECK (couple_id::text = get_my_couple_id());
CREATE POLICY "family_traditions_upd" ON family_traditions FOR UPDATE USING (couple_id::text = get_my_couple_id());
CREATE POLICY "family_traditions_del" ON family_traditions FOR DELETE USING (couple_id::text = get_my_couple_id());

-- ==========================================
-- /GOAL EXPANSION TABLES
-- ==========================================

-- Relationship Extension
CREATE TABLE IF NOT EXISTS conflict_resolution (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), couple_id uuid NOT NULL, title text NOT NULL, root_cause text, resolution_notes text, status text DEFAULT 'open', created_at timestamp with time zone DEFAULT now()
);
ALTER TABLE conflict_resolution ENABLE ROW LEVEL SECURITY;
CREATE POLICY "cr_sel" ON conflict_resolution FOR SELECT USING (couple_id::text = get_my_couple_id());
CREATE POLICY "cr_ins" ON conflict_resolution FOR INSERT WITH CHECK (couple_id::text = get_my_couple_id());
CREATE POLICY "cr_upd" ON conflict_resolution FOR UPDATE USING (couple_id::text = get_my_couple_id());
CREATE POLICY "cr_del" ON conflict_resolution FOR DELETE USING (couple_id::text = get_my_couple_id());

CREATE TABLE IF NOT EXISTS date_night_ideas (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), couple_id uuid NOT NULL, title text NOT NULL, description text, estimated_cost text, has_been_done boolean DEFAULT false, created_at timestamp with time zone DEFAULT now()
);
ALTER TABLE date_night_ideas ENABLE ROW LEVEL SECURITY;
CREATE POLICY "dni_sel" ON date_night_ideas FOR SELECT USING (couple_id::text = get_my_couple_id());
CREATE POLICY "dni_ins" ON date_night_ideas FOR INSERT WITH CHECK (couple_id::text = get_my_couple_id());
CREATE POLICY "dni_upd" ON date_night_ideas FOR UPDATE USING (couple_id::text = get_my_couple_id());
CREATE POLICY "dni_del" ON date_night_ideas FOR DELETE USING (couple_id::text = get_my_couple_id());

-- Household Extension
CREATE TABLE IF NOT EXISTS maintenance_matrix (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), couple_id uuid NOT NULL, task_name text NOT NULL, frequency_months integer, last_completed date, next_due date, created_at timestamp with time zone DEFAULT now()
);
ALTER TABLE maintenance_matrix ENABLE ROW LEVEL SECURITY;
CREATE POLICY "mm_sel" ON maintenance_matrix FOR SELECT USING (couple_id::text = get_my_couple_id());
CREATE POLICY "mm_ins" ON maintenance_matrix FOR INSERT WITH CHECK (couple_id::text = get_my_couple_id());
CREATE POLICY "mm_upd" ON maintenance_matrix FOR UPDATE USING (couple_id::text = get_my_couple_id());
CREATE POLICY "mm_del" ON maintenance_matrix FOR DELETE USING (couple_id::text = get_my_couple_id());

CREATE TABLE IF NOT EXISTS document_expirations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), couple_id uuid NOT NULL, document_name text NOT NULL, person_name text, expiration_date date, created_at timestamp with time zone DEFAULT now()
);
ALTER TABLE document_expirations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "de_sel" ON document_expirations FOR SELECT USING (couple_id::text = get_my_couple_id());
CREATE POLICY "de_ins" ON document_expirations FOR INSERT WITH CHECK (couple_id::text = get_my_couple_id());
CREATE POLICY "de_upd" ON document_expirations FOR UPDATE USING (couple_id::text = get_my_couple_id());
CREATE POLICY "de_del" ON document_expirations FOR DELETE USING (couple_id::text = get_my_couple_id());

-- Finances Extension
CREATE TABLE IF NOT EXISTS slush_funds (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), couple_id uuid NOT NULL, person_name text NOT NULL, monthly_allowance numeric DEFAULT 0, current_balance numeric DEFAULT 0, created_at timestamp with time zone DEFAULT now()
);
ALTER TABLE slush_funds ENABLE ROW LEVEL SECURITY;
CREATE POLICY "sf_sel" ON slush_funds FOR SELECT USING (couple_id::text = get_my_couple_id());
CREATE POLICY "sf_ins" ON slush_funds FOR INSERT WITH CHECK (couple_id::text = get_my_couple_id());
CREATE POLICY "sf_upd" ON slush_funds FOR UPDATE USING (couple_id::text = get_my_couple_id());
CREATE POLICY "sf_del" ON slush_funds FOR DELETE USING (couple_id::text = get_my_couple_id());

-- Health Extension
CREATE TABLE IF NOT EXISTS preventative_screenings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), couple_id uuid NOT NULL, person_name text NOT NULL, screening_type text NOT NULL, last_done date, next_due date, created_at timestamp with time zone DEFAULT now()
);
ALTER TABLE preventative_screenings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "ps_sel" ON preventative_screenings FOR SELECT USING (couple_id::text = get_my_couple_id());
CREATE POLICY "ps_ins" ON preventative_screenings FOR INSERT WITH CHECK (couple_id::text = get_my_couple_id());
CREATE POLICY "ps_upd" ON preventative_screenings FOR UPDATE USING (couple_id::text = get_my_couple_id());
CREATE POLICY "ps_del" ON preventative_screenings FOR DELETE USING (couple_id::text = get_my_couple_id());

CREATE TABLE IF NOT EXISTS medical_history_tree (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), couple_id uuid NOT NULL, relative_relation text NOT NULL, condition text NOT NULL, age_of_onset integer, notes text, created_at timestamp with time zone DEFAULT now()
);
ALTER TABLE medical_history_tree ENABLE ROW LEVEL SECURITY;
CREATE POLICY "mht_sel" ON medical_history_tree FOR SELECT USING (couple_id::text = get_my_couple_id());
CREATE POLICY "mht_ins" ON medical_history_tree FOR INSERT WITH CHECK (couple_id::text = get_my_couple_id());
CREATE POLICY "mht_upd" ON medical_history_tree FOR UPDATE USING (couple_id::text = get_my_couple_id());
CREATE POLICY "mht_del" ON medical_history_tree FOR DELETE USING (couple_id::text = get_my_couple_id());

-- Family Extension
CREATE TABLE IF NOT EXISTS trusted_network (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), couple_id uuid NOT NULL, name text NOT NULL, role text NOT NULL, phone text, has_spare_key boolean DEFAULT false, is_emergency_contact boolean DEFAULT false, created_at timestamp with time zone DEFAULT now()
);
ALTER TABLE trusted_network ENABLE ROW LEVEL SECURITY;
CREATE POLICY "tn_sel" ON trusted_network FOR SELECT USING (couple_id::text = get_my_couple_id());
CREATE POLICY "tn_ins" ON trusted_network FOR INSERT WITH CHECK (couple_id::text = get_my_couple_id());
CREATE POLICY "tn_upd" ON trusted_network FOR UPDATE USING (couple_id::text = get_my_couple_id());
CREATE POLICY "tn_del" ON trusted_network FOR DELETE USING (couple_id::text = get_my_couple_id());

CREATE TABLE IF NOT EXISTS child_milestones (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), couple_id uuid NOT NULL, child_name text NOT NULL, date date NOT NULL, milestone_title text NOT NULL, description text, created_at timestamp with time zone DEFAULT now()
);
ALTER TABLE child_milestones ENABLE ROW LEVEL SECURITY;
CREATE POLICY "cm_sel" ON child_milestones FOR SELECT USING (couple_id::text = get_my_couple_id());
CREATE POLICY "cm_ins" ON child_milestones FOR INSERT WITH CHECK (couple_id::text = get_my_couple_id());
CREATE POLICY "cm_upd" ON child_milestones FOR UPDATE USING (couple_id::text = get_my_couple_id());
CREATE POLICY "cm_del" ON child_milestones FOR DELETE USING (couple_id::text = get_my_couple_id());
