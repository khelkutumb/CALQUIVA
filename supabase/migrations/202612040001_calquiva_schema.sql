CREATE SCHEMA IF NOT EXISTS calquiva AUTHORIZATION postgres;
COMMENT ON SCHEMA calquiva IS 'CALQUIVA application namespace. Keep all CALQUIVA-specific database objects here; do not reuse public tables from other products.';
REVOKE ALL ON SCHEMA calquiva FROM PUBLIC;
REVOKE ALL ON SCHEMA calquiva FROM anon;
REVOKE ALL ON SCHEMA calquiva FROM authenticated;

CREATE TABLE IF NOT EXISTS calquiva.calquiva_users (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS calquiva.calquiva_profiles (
  user_id uuid PRIMARY KEY REFERENCES calquiva.calquiva_users(id) ON DELETE CASCADE,
  display_name text NOT NULL DEFAULT '' CHECK (char_length(display_name) <= 80),
  username text UNIQUE CHECK (
    username IS NULL OR username ~ '^[a-z0-9](?:[a-z0-9_-]{1,28}[a-z0-9])?$'
  ),
  avatar_object_key text,
  preferences jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(preferences) = 'object'),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE calquiva.calquiva_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE calquiva.calquiva_profiles ENABLE ROW LEVEL SECURITY;

GRANT USAGE ON SCHEMA calquiva TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON calquiva.calquiva_users TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON calquiva.calquiva_profiles TO authenticated;

CREATE POLICY "CALQUIVA users can read their own user row"
  ON calquiva.calquiva_users FOR SELECT TO authenticated
  USING ((select auth.uid()) = id);
CREATE POLICY "CALQUIVA users can create their own user row"
  ON calquiva.calquiva_users FOR INSERT TO authenticated
  WITH CHECK ((select auth.uid()) = id);
CREATE POLICY "CALQUIVA users can update their own user row"
  ON calquiva.calquiva_users FOR UPDATE TO authenticated
  USING ((select auth.uid()) = id)
  WITH CHECK ((select auth.uid()) = id);
CREATE POLICY "CALQUIVA users can delete their own user row"
  ON calquiva.calquiva_users FOR DELETE TO authenticated
  USING ((select auth.uid()) = id);

CREATE POLICY "CALQUIVA users can read their own profile"
  ON calquiva.calquiva_profiles FOR SELECT TO authenticated
  USING ((select auth.uid()) = user_id);
CREATE POLICY "CALQUIVA users can create their own profile"
  ON calquiva.calquiva_profiles FOR INSERT TO authenticated
  WITH CHECK ((select auth.uid()) = user_id);
CREATE POLICY "CALQUIVA users can update their own profile"
  ON calquiva.calquiva_profiles FOR UPDATE TO authenticated
  USING ((select auth.uid()) = user_id)
  WITH CHECK ((select auth.uid()) = user_id);
CREATE POLICY "CALQUIVA users can delete their own profile"
  ON calquiva.calquiva_profiles FOR DELETE TO authenticated
  USING ((select auth.uid()) = user_id);

COMMENT ON TABLE calquiva.calquiva_users IS 'CALQUIVA-specific user records; identity is owned by Supabase Auth.';
COMMENT ON TABLE calquiva.calquiva_profiles IS 'CALQUIVA-specific profile and preference data; isolated from other products.';
