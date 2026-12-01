-- 2. PUBLIC 
-- WARNING: This schema is for context only and is not meant to be run.

-- Table order and constraints may not be valid for execution.



CREATE TABLE public.users (

  id text NOT NULL,

  email text NOT NULL,

  display_name text NOT NULL,

  avatar_url text,

  avatar_letter character,

  timezone text NOT NULL DEFAULT 'UTC'::text,

  locale text NOT NULL DEFAULT 'en-US'::text,

  onboarding_completed boolean NOT NULL DEFAULT false,

  subscription_tier text NOT NULL DEFAULT 'free'::text,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  updated_at timestamp without time zone NOT NULL,

  CONSTRAINT users_pkey PRIMARY KEY (id)

);

CREATE TABLE public.couples (

  id text NOT NULL,

  partner1_id text NOT NULL,

  partner2_id text,

  invite_code character varying,

  life_stage text,

  relationship_type text,

  family_structure text,

  anniversary_date date,

  linked_at timestamp without time zone,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT couples_pkey PRIMARY KEY (id),

  CONSTRAINT couples_partner1_id_fkey FOREIGN KEY (partner1_id) REFERENCES public.users(id),

  CONSTRAINT couples_partner2_id_fkey FOREIGN KEY (partner2_id) REFERENCES public.users(id)

);

CREATE TABLE public.onboarding_responses (

  id text NOT NULL,

  user_id text NOT NULL,

  couple_id text,

  step text NOT NULL,

  response jsonb NOT NULL,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT onboarding_responses_pkey PRIMARY KEY (id),

  CONSTRAINT onboarding_responses_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id),

  CONSTRAINT onboarding_responses_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.relationship_health_scores (

  id text NOT NULL,

  couple_id text NOT NULL,

  overall_score integer NOT NULL,

  communication integer NOT NULL DEFAULT 0,

  trust integer NOT NULL DEFAULT 0,

  intimacy integer NOT NULL DEFAULT 0,

  quality_time integer NOT NULL DEFAULT 0,

  shared_goals integer NOT NULL DEFAULT 0,

  recorded_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT relationship_health_scores_pkey PRIMARY KEY (id),

  CONSTRAINT relationship_health_scores_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.love_language_profiles (

  id text NOT NULL,

  user_id text NOT NULL,

  quality_time integer NOT NULL DEFAULT 0,

  acts_of_service integer NOT NULL DEFAULT 0,

  receiving_gifts integer NOT NULL DEFAULT 0,

  physical_touch integer NOT NULL DEFAULT 0,

  words_of_affirmation integer NOT NULL DEFAULT 0,

  updated_at timestamp without time zone NOT NULL,

  CONSTRAINT love_language_profiles_pkey PRIMARY KEY (id),

  CONSTRAINT love_language_profiles_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id)

);

CREATE TABLE public.gratitude_wall (

  id text NOT NULL,

  couple_id text NOT NULL,

  author_id text,

  message text NOT NULL,

  emoji text,

  is_private boolean NOT NULL DEFAULT false,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT gratitude_wall_pkey PRIMARY KEY (id),

  CONSTRAINT gratitude_wall_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.date_ideas (

  id text NOT NULL,

  couple_id text NOT NULL,

  title text NOT NULL,

  category text,

  budget text,

  rating integer,

  completed boolean NOT NULL DEFAULT false,

  completed_at timestamp without time zone,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT date_ideas_pkey PRIMARY KEY (id),

  CONSTRAINT date_ideas_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.relationship_milestones (

  id text NOT NULL,

  couple_id text NOT NULL,

  title text NOT NULL,

  date date NOT NULL,

  icon text,

  description text,

  photo_url text,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT relationship_milestones_pkey PRIMARY KEY (id),

  CONSTRAINT relationship_milestones_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.time_capsules (

  id text NOT NULL,

  couple_id text NOT NULL,

  title text NOT NULL,

  content text,

  open_date date NOT NULL,

  is_opened boolean NOT NULL DEFAULT false,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT time_capsules_pkey PRIMARY KEY (id),

  CONSTRAINT time_capsules_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.love_letters (

  id text NOT NULL,

  couple_id text NOT NULL,

  author_id text,

  content text NOT NULL,

  template text,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT love_letters_pkey PRIMARY KEY (id),

  CONSTRAINT love_letters_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.household_tasks (

  id text NOT NULL,

  couple_id text NOT NULL,

  title text NOT NULL,

  assignee_id text,

  priority text NOT NULL DEFAULT 'medium'::text,

  completed boolean NOT NULL DEFAULT false,

  recurring text,

  points integer NOT NULL DEFAULT 0,

  due_date timestamp without time zone,

  completed_at timestamp without time zone,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT household_tasks_pkey PRIMARY KEY (id),

  CONSTRAINT household_tasks_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.grocery_list (

  id text NOT NULL,

  couple_id text NOT NULL,

  item text NOT NULL,

  category text,

  checked boolean NOT NULL DEFAULT false,

  added_by text,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT grocery_list_pkey PRIMARY KEY (id),

  CONSTRAINT grocery_list_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.meal_plans (

  id text NOT NULL,

  couple_id text NOT NULL,

  day_of_week integer NOT NULL,

  week_start date NOT NULL,

  breakfast text,

  lunch text,

  dinner text,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT meal_plans_pkey PRIMARY KEY (id),

  CONSTRAINT meal_plans_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.service_providers (

  id text NOT NULL,

  couple_id text NOT NULL,

  name text NOT NULL,

  service text,

  phone text,

  email text,

  rating integer,

  notes text,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT service_providers_pkey PRIMARY KEY (id),

  CONSTRAINT service_providers_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.home_appliances (

  id text NOT NULL,

  couple_id text NOT NULL,

  name text NOT NULL,

  brand text,

  model text,

  purchase_date date,

  warranty_until date,

  serial_number text,

  manual_url text,

  receipt_url text,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT home_appliances_pkey PRIMARY KEY (id),

  CONSTRAINT home_appliances_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.maintenance_tasks (

  id text NOT NULL,

  couple_id text NOT NULL,

  task text NOT NULL,

  due_date date,

  status text,

  priority text,

  seasonal text,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT maintenance_tasks_pkey PRIMARY KEY (id),

  CONSTRAINT maintenance_tasks_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.energy_usage (

  id text NOT NULL,

  couple_id text NOT NULL,

  month text NOT NULL,

  electricity numeric,

  gas numeric,

  water numeric,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT energy_usage_pkey PRIMARY KEY (id),

  CONSTRAINT energy_usage_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.financial_accounts (

  id text NOT NULL,

  couple_id text NOT NULL,

  name text NOT NULL,

  type text,

  balance numeric NOT NULL DEFAULT 0,

  institution text,

  owner_id text,

  last_synced timestamp without time zone,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT financial_accounts_pkey PRIMARY KEY (id),

  CONSTRAINT financial_accounts_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.transactions (

  id text NOT NULL,

  account_id text,

  couple_id text NOT NULL,

  description text NOT NULL,

  amount numeric NOT NULL,

  category text,

  date date NOT NULL,

  is_recurring boolean NOT NULL DEFAULT false,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT transactions_pkey PRIMARY KEY (id),

  CONSTRAINT transactions_account_id_fkey FOREIGN KEY (account_id) REFERENCES public.financial_accounts(id),

  CONSTRAINT transactions_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.budgets (

  id text NOT NULL,

  couple_id text NOT NULL,

  category text NOT NULL,

  monthly_limit numeric NOT NULL,

  month text,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT budgets_pkey PRIMARY KEY (id),

  CONSTRAINT budgets_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.bills (

  id text NOT NULL,

  couple_id text NOT NULL,

  name text NOT NULL,

  amount numeric,

  due_day integer,

  category text,

  auto_pay boolean NOT NULL DEFAULT false,

  status text NOT NULL DEFAULT 'active'::text,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT bills_pkey PRIMARY KEY (id),

  CONSTRAINT bills_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.subscriptions (

  id text NOT NULL,

  couple_id text NOT NULL,

  name text NOT NULL,

  cost numeric,

  frequency text,

  category text,

  shared boolean NOT NULL DEFAULT true,

  next_billing date,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT subscriptions_pkey PRIMARY KEY (id),

  CONSTRAINT subscriptions_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.debts (

  id text NOT NULL,

  couple_id text NOT NULL,

  name text NOT NULL,

  balance numeric NOT NULL,

  interest_rate numeric,

  minimum_payment numeric,

  owner_id text,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT debts_pkey PRIMARY KEY (id),

  CONSTRAINT debts_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.insurance_policies (

  id text NOT NULL,

  couple_id text NOT NULL,

  type text,

  provider text,

  policy_number text,

  premium numeric,

  coverage numeric,

  renewal_date date,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT insurance_policies_pkey PRIMARY KEY (id),

  CONSTRAINT insurance_policies_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.financial_goals (

  id text NOT NULL,

  couple_id text NOT NULL,

  name text NOT NULL,

  target_amount numeric NOT NULL,

  current_amount numeric NOT NULL DEFAULT 0,

  target_date date,

  category text,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT financial_goals_pkey PRIMARY KEY (id),

  CONSTRAINT financial_goals_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.credit_scores (

  id text NOT NULL,

  user_id text NOT NULL,

  score integer NOT NULL,

  recorded_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT credit_scores_pkey PRIMARY KEY (id),

  CONSTRAINT credit_scores_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id)

);

CREATE TABLE public.family_readiness (

  id text NOT NULL,

  couple_id text NOT NULL,

  overall_score integer,

  financial_score integer,

  emotional_score integer,

  housing_score integer,

  career_score integer,

  updated_at timestamp without time zone NOT NULL,

  CONSTRAINT family_readiness_pkey PRIMARY KEY (id),

  CONSTRAINT family_readiness_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.fertility_tracking (

  id text NOT NULL,

  user_id text NOT NULL,

  date date NOT NULL,

  cycle_day integer,

  temperature numeric,

  mood text,

  notes text,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT fertility_tracking_pkey PRIMARY KEY (id),

  CONSTRAINT fertility_tracking_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id)

);

CREATE TABLE public.pregnancy_tracking (

  id text NOT NULL,

  couple_id text NOT NULL,

  due_date date,

  current_week integer,

  notes text,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT pregnancy_tracking_pkey PRIMARY KEY (id),

  CONSTRAINT pregnancy_tracking_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.children (

  id text NOT NULL,

  couple_id text NOT NULL,

  name text NOT NULL,

  birth_date date,

  photo_url text,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT children_pkey PRIMARY KEY (id),

  CONSTRAINT children_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.child_vaccinations (

  id text NOT NULL,

  child_id text NOT NULL,

  vaccine text NOT NULL,

  date_given date,

  next_due date,

  administrator text,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT child_vaccinations_pkey PRIMARY KEY (id),

  CONSTRAINT child_vaccinations_child_id_fkey FOREIGN KEY (child_id) REFERENCES public.children(id)

);

CREATE TABLE public.eldercare_contacts (

  id text NOT NULL,

  couple_id text NOT NULL,

  name text NOT NULL,

  age integer,

  relationship text,

  needs text,

  medications integer DEFAULT 0,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT eldercare_contacts_pkey PRIMARY KEY (id),

  CONSTRAINT eldercare_contacts_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.health_profiles (

  id text NOT NULL,

  user_id text NOT NULL,

  blood_type text,

  conditions jsonb NOT NULL DEFAULT '[]'::jsonb,

  allergies jsonb NOT NULL DEFAULT '[]'::jsonb,

  emergency_contact text,

  doctor_name text,

  doctor_phone text,

  updated_at timestamp without time zone NOT NULL,

  CONSTRAINT health_profiles_pkey PRIMARY KEY (id),

  CONSTRAINT health_profiles_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id)

);

CREATE TABLE public.medications (

  id text NOT NULL,

  user_id text NOT NULL,

  name text NOT NULL,

  dosage text,

  frequency text,

  time_of_day text,

  prescriber text,

  start_date date,

  end_date date,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT medications_pkey PRIMARY KEY (id),

  CONSTRAINT medications_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id)

);

CREATE TABLE public.health_metrics (

  id text NOT NULL,

  user_id text NOT NULL,

  date date NOT NULL,

  steps integer,

  calories integer,

  active_minutes integer,

  sleep_hours numeric,

  water_intake integer,

  weight numeric,

  mood text,

  stress_level integer,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT health_metrics_pkey PRIMARY KEY (id),

  CONSTRAINT health_metrics_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id)

);

CREATE TABLE public.lab_results (

  id text NOT NULL,

  user_id text NOT NULL,

  test_name text NOT NULL,

  value text,

  unit text,

  reference_range text,

  date date NOT NULL,

  status text,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT lab_results_pkey PRIMARY KEY (id),

  CONSTRAINT lab_results_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id)

);

CREATE TABLE public.career_profiles (

  id text NOT NULL,

  user_id text NOT NULL,

  role text,

  company text,

  salary numeric,

  satisfaction integer,

  start_date date,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT career_profiles_pkey PRIMARY KEY (id),

  CONSTRAINT career_profiles_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id)

);

CREATE TABLE public.skills (

  id text NOT NULL,

  user_id text NOT NULL,

  name text NOT NULL,

  level integer NOT NULL DEFAULT 0,

  category text,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT skills_pkey PRIMARY KEY (id),

  CONSTRAINT skills_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id)

);

CREATE TABLE public.learning_items (

  id text NOT NULL,

  user_id text NOT NULL,

  title text NOT NULL,

  type text,

  platform text,

  progress integer NOT NULL DEFAULT 0,

  target_date date,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT learning_items_pkey PRIMARY KEY (id),

  CONSTRAINT learning_items_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id)

);

CREATE TABLE public.job_applications (

  id text NOT NULL,

  user_id text NOT NULL,

  company text NOT NULL,

  role text,

  status text,

  applied_date date,

  notes text,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT job_applications_pkey PRIMARY KEY (id),

  CONSTRAINT job_applications_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id)

);

CREATE TABLE public.life_goals (

  id text NOT NULL,

  couple_id text NOT NULL,

  title text NOT NULL,

  category text,

  progress integer NOT NULL DEFAULT 0,

  priority text,

  target_date date,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT life_goals_pkey PRIMARY KEY (id),

  CONSTRAINT life_goals_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.bucket_list (

  id text NOT NULL,

  couple_id text NOT NULL,

  title text NOT NULL,

  category text,

  progress integer NOT NULL DEFAULT 0,

  completed boolean NOT NULL DEFAULT false,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT bucket_list_pkey PRIMARY KEY (id),

  CONSTRAINT bucket_list_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.retirement_planning (

  id text NOT NULL,

  couple_id text NOT NULL,

  target_age integer,

  current_savings numeric,

  monthly_contribution numeric,

  target_amount numeric,

  updated_at timestamp without time zone NOT NULL,

  CONSTRAINT retirement_planning_pkey PRIMARY KEY (id),

  CONSTRAINT retirement_planning_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.social_events (

  id text NOT NULL,

  couple_id text NOT NULL,

  title text NOT NULL,

  date timestamp without time zone,

  type text,

  rsvp text,

  location text,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT social_events_pkey PRIMARY KEY (id),

  CONSTRAINT social_events_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.gift_tracker (

  id text NOT NULL,

  couple_id text NOT NULL,

  person text NOT NULL,

  occasion text,

  date date,

  budget numeric,

  idea text,

  status text,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT gift_tracker_pkey PRIMARY KEY (id),

  CONSTRAINT gift_tracker_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.friend_contacts (

  id text NOT NULL,

  couple_id text NOT NULL,

  name text NOT NULL,

  relationship text,

  last_contact date,

  birthday date,

  notes text,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT friend_contacts_pkey PRIMARY KEY (id),

  CONSTRAINT friend_contacts_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.pets (

  id text NOT NULL,

  couple_id text NOT NULL,

  name text NOT NULL,

  species text,

  breed text,

  birth_date date,

  weight text,

  microchip text,

  photo_url text,

  vet_name text,

  vet_phone text,

  insurance_id text,

  allergies jsonb NOT NULL DEFAULT '[]'::jsonb,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT pets_pkey PRIMARY KEY (id),

  CONSTRAINT pets_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.pet_vaccinations (

  id text NOT NULL,

  pet_id text NOT NULL,

  vaccine text NOT NULL,

  date_given date,

  next_due date,

  status text,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT pet_vaccinations_pkey PRIMARY KEY (id),

  CONSTRAINT pet_vaccinations_pet_id_fkey FOREIGN KEY (pet_id) REFERENCES public.pets(id)

);

CREATE TABLE public.pet_feeding (

  id text NOT NULL,

  pet_id text NOT NULL,

  meal text,

  time text,

  food text,

  notes text,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT pet_feeding_pkey PRIMARY KEY (id),

  CONSTRAINT pet_feeding_pet_id_fkey FOREIGN KEY (pet_id) REFERENCES public.pets(id)

);

CREATE TABLE public.pet_expenses (

  id text NOT NULL,

  couple_id text NOT NULL,

  pet_id text,

  date date NOT NULL,

  category text,

  description text,

  amount numeric NOT NULL,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT pet_expenses_pkey PRIMARY KEY (id),

  CONSTRAINT pet_expenses_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.vehicles (

  id text NOT NULL,

  couple_id text NOT NULL,

  name text,

  make text,

  model text,

  year integer,

  color text,

  mileage integer,

  vin text,

  license_plate text,

  insurance_provider text,

  insurance_expiry date,

  registration_expiry date,

  loan_balance numeric,

  monthly_payment numeric,

  owner_id text,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT vehicles_pkey PRIMARY KEY (id),

  CONSTRAINT vehicles_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.vehicle_service_log (

  id text NOT NULL,

  vehicle_id text NOT NULL,

  date date NOT NULL,

  service text NOT NULL,

  mileage integer,

  cost numeric,

  shop text,

  notes text,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT vehicle_service_log_pkey PRIMARY KEY (id),

  CONSTRAINT vehicle_service_log_vehicle_id_fkey FOREIGN KEY (vehicle_id) REFERENCES public.vehicles(id)

);

CREATE TABLE public.fuel_log (

  id text NOT NULL,

  vehicle_id text NOT NULL,

  date date NOT NULL,

  gallons numeric,

  cost numeric,

  odometer integer,

  mpg numeric,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT fuel_log_pkey PRIMARY KEY (id),

  CONSTRAINT fuel_log_vehicle_id_fkey FOREIGN KEY (vehicle_id) REFERENCES public.vehicles(id)

);

CREATE TABLE public.habits (

  id text NOT NULL,

  couple_id text NOT NULL,

  name text NOT NULL,

  icon text,

  color text,

  frequency text,

  owner_type text,

  owner_id text,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT habits_pkey PRIMARY KEY (id),

  CONSTRAINT habits_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.habit_completions (

  id text NOT NULL,

  habit_id text NOT NULL,

  user_id text,

  date date NOT NULL,

  completed boolean NOT NULL DEFAULT true,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT habit_completions_pkey PRIMARY KEY (id),

  CONSTRAINT habit_completions_habit_id_fkey FOREIGN KEY (habit_id) REFERENCES public.habits(id)

);

CREATE TABLE public.calendar_events (

  id text NOT NULL,

  couple_id text NOT NULL,

  title text NOT NULL,

  date timestamp without time zone NOT NULL,

  end_date timestamp without time zone,

  all_day boolean NOT NULL DEFAULT false,

  pillar text,

  color text,

  owner_id text,

  recurring text,

  reminder_minutes integer,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT calendar_events_pkey PRIMARY KEY (id),

  CONSTRAINT calendar_events_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.journal_entries (

  id text NOT NULL,

  couple_id text NOT NULL,

  author_id text,

  is_shared boolean NOT NULL DEFAULT true,

  title text,

  content text NOT NULL,

  mood text,

  tags jsonb NOT NULL DEFAULT '[]'::jsonb,

  photo_urls jsonb NOT NULL DEFAULT '[]'::jsonb,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT journal_entries_pkey PRIMARY KEY (id),

  CONSTRAINT journal_entries_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.gratitude_journal_entries (

  id text NOT NULL,

  couple_id text NOT NULL,

  author_id text,

  text text NOT NULL,

  date date NOT NULL DEFAULT CURRENT_TIMESTAMP,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT gratitude_journal_entries_pkey PRIMARY KEY (id),

  CONSTRAINT gratitude_journal_entries_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.trips (

  id text NOT NULL,

  couple_id text NOT NULL,

  title text NOT NULL,

  destination text,

  start_date date,

  end_date date,

  status text,

  budget numeric,

  spent numeric NOT NULL DEFAULT 0,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT trips_pkey PRIMARY KEY (id),

  CONSTRAINT trips_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.trip_bookings (

  id text NOT NULL,

  trip_id text NOT NULL,

  type text,

  name text,

  cost numeric,

  confirmed boolean NOT NULL DEFAULT false,

  confirmation_number text,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT trip_bookings_pkey PRIMARY KEY (id),

  CONSTRAINT trip_bookings_trip_id_fkey FOREIGN KEY (trip_id) REFERENCES public.trips(id)

);

CREATE TABLE public.packing_items (

  id text NOT NULL,

  trip_id text NOT NULL,

  category text,

  name text NOT NULL,

  packed boolean NOT NULL DEFAULT false,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT packing_items_pkey PRIMARY KEY (id),

  CONSTRAINT packing_items_trip_id_fkey FOREIGN KEY (trip_id) REFERENCES public.trips(id)

);

CREATE TABLE public.meditation_sessions (

  id text NOT NULL,

  user_id text NOT NULL,

  duration integer NOT NULL,

  type text,

  mood_after text,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT meditation_sessions_pkey PRIMARY KEY (id),

  CONSTRAINT meditation_sessions_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id)

);

CREATE TABLE public.affirmations (

  id text NOT NULL,

  couple_id text,

  text text NOT NULL,

  category text,

  is_favorite boolean NOT NULL DEFAULT false,

  is_system boolean NOT NULL DEFAULT true,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT affirmations_pkey PRIMARY KEY (id),

  CONSTRAINT affirmations_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.notes (

  id text NOT NULL,

  couple_id text NOT NULL,

  author_id text,

  title text NOT NULL,

  content text,

  color text,

  pinned boolean NOT NULL DEFAULT false,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  updated_at timestamp without time zone NOT NULL,

  CONSTRAINT notes_pkey PRIMARY KEY (id),

  CONSTRAINT notes_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.inventory_rooms (

  id text NOT NULL,

  couple_id text NOT NULL,

  name text NOT NULL,

  sort_order integer NOT NULL DEFAULT 0,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT inventory_rooms_pkey PRIMARY KEY (id),

  CONSTRAINT inventory_rooms_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.inventory_items (

  id text NOT NULL,

  room_id text NOT NULL,

  name text NOT NULL,

  value numeric,

  purchase_date date,

  serial_number text,

  photo_url text,

  receipt_url text,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT inventory_items_pkey PRIMARY KEY (id),

  CONSTRAINT inventory_items_room_id_fkey FOREIGN KEY (room_id) REFERENCES public.inventory_rooms(id)

);

CREATE TABLE public.documents (

  id text NOT NULL,

  couple_id text NOT NULL,

  name text NOT NULL,

  category text,

  file_url text,

  expiry_date date,

  uploaded boolean NOT NULL DEFAULT false,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT documents_pkey PRIMARY KEY (id),

  CONSTRAINT documents_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.emergency_info (

  id text NOT NULL,

  user_id text NOT NULL,

  blood_type text,

  allergies jsonb NOT NULL DEFAULT '[]'::jsonb,

  medications jsonb NOT NULL DEFAULT '[]'::jsonb,

  insurance_id text,

  emergency_contact_name text,

  emergency_contact_phone text,

  doctor_name text,

  doctor_phone text,

  updated_at timestamp without time zone NOT NULL,

  CONSTRAINT emergency_info_pkey PRIMARY KEY (id),

  CONSTRAINT emergency_info_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id)

);

CREATE TABLE public.ai_conversations (

  id text NOT NULL,

  couple_id text NOT NULL,

  messages jsonb NOT NULL DEFAULT '[]'::jsonb,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  updated_at timestamp without time zone NOT NULL,

  CONSTRAINT ai_conversations_pkey PRIMARY KEY (id),

  CONSTRAINT ai_conversations_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.ai_insights (

  id text NOT NULL,

  couple_id text NOT NULL,

  pillar text,

  insight_type text,

  title text,

  content text,

  dismissed boolean NOT NULL DEFAULT false,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT ai_insights_pkey PRIMARY KEY (id),

  CONSTRAINT ai_insights_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.couple_goals (

  id text NOT NULL,

  couple_id text NOT NULL,

  title text NOT NULL,

  category text,

  progress integer NOT NULL DEFAULT 0,

  status text,

  linked_savings numeric,

  target_date date,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT couple_goals_pkey PRIMARY KEY (id),

  CONSTRAINT couple_goals_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.notifications (

  id text NOT NULL,

  user_id text NOT NULL,

  couple_id text,

  type text,

  title text,

  body text,

  pillar text,

  read boolean NOT NULL DEFAULT false,

  action_url text,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT notifications_pkey PRIMARY KEY (id),

  CONSTRAINT notifications_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id),

  CONSTRAINT notifications_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.activity_feed (

  id text NOT NULL,

  couple_id text NOT NULL,

  user_id text,

  action text NOT NULL,

  pillar text,

  icon text,

  entity_type text,

  entity_id text,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT activity_feed_pkey PRIMARY KEY (id),

  CONSTRAINT activity_feed_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id),

  CONSTRAINT activity_feed_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id)

);

CREATE TABLE public.user_settings (

  id text NOT NULL,

  user_id text NOT NULL,

  theme text NOT NULL DEFAULT 'light'::text,

  notifications_enabled boolean NOT NULL DEFAULT true,

  nudge_preferences jsonb NOT NULL DEFAULT '{}'::jsonb,

  privacy_settings jsonb NOT NULL DEFAULT '{}'::jsonb,

  language text NOT NULL DEFAULT 'en'::text,

  updated_at timestamp without time zone NOT NULL,

  CONSTRAINT user_settings_pkey PRIMARY KEY (id),

  CONSTRAINT user_settings_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id)

);

CREATE TABLE public.weekly_reports (

  id text NOT NULL,

  couple_id text NOT NULL,

  week_start date NOT NULL,

  report_data jsonb NOT NULL,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT weekly_reports_pkey PRIMARY KEY (id),

  CONSTRAINT weekly_reports_couple_id_fkey FOREIGN KEY (couple_id) REFERENCES public.couples(id)

);

CREATE TABLE public.academy_progress (

  id text NOT NULL,

  user_id text NOT NULL,

  course_id text NOT NULL,

  lessons_completed integer NOT NULL DEFAULT 0,

  completed_at timestamp without time zone,

  created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT academy_progress_pkey PRIMARY KEY (id),

  CONSTRAINT academy_progress_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id)

);

CREATE TABLE public._prisma_migrations (

  id character varying NOT NULL,

  checksum character varying NOT NULL,

  finished_at timestamp with time zone,

  migration_name character varying NOT NULL,

  logs text,

  rolled_back_at timestamp with time zone,

  started_at timestamp with time zone NOT NULL DEFAULT now(),

  applied_steps_count integer NOT NULL DEFAULT 0,

  CONSTRAINT _prisma_migrations_pkey PRIMARY KEY (id)

);

CREATE TABLE public.couple_advisors (

  id uuid NOT NULL DEFAULT gen_random_uuid(),

  couple_id uuid NOT NULL,

  name text NOT NULL,

  role text NOT NULL,

  email text,

  phone text,

  granted_pillars jsonb DEFAULT '[]'::jsonb,

  created_at timestamp with time zone DEFAULT now(),

  updated_at timestamp with time zone DEFAULT now(),

  CONSTRAINT couple_advisors_pkey PRIMARY KEY (id)

);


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
