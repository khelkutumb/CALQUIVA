-- Rename Calcurekha's isolated database namespace without moving or dropping data.
BEGIN;
ALTER SCHEMA calquiva RENAME TO calcurekha;
COMMENT ON SCHEMA calcurekha IS
  'Calcurekha application namespace. Keep Calcurekha-specific database objects here; do not reuse public tables from other products.';

ALTER TABLE calcurekha.calquiva_users RENAME TO calcurekha_users;
ALTER TABLE calcurekha.calcurekha_users RENAME CONSTRAINT calquiva_users_pkey TO calcurekha_users_pkey;
ALTER TABLE calcurekha.calcurekha_users RENAME CONSTRAINT calquiva_users_id_fkey TO calcurekha_users_id_fkey;

ALTER TABLE calcurekha.calquiva_profiles RENAME TO calcurekha_profiles;
ALTER TABLE calcurekha.calcurekha_profiles RENAME CONSTRAINT calquiva_profiles_pkey TO calcurekha_profiles_pkey;
ALTER TABLE calcurekha.calcurekha_profiles RENAME CONSTRAINT calquiva_profiles_username_key TO calcurekha_profiles_username_key;
ALTER TABLE calcurekha.calcurekha_profiles RENAME CONSTRAINT calquiva_profiles_user_id_fkey TO calcurekha_profiles_user_id_fkey;
ALTER TABLE calcurekha.calcurekha_profiles RENAME CONSTRAINT calquiva_profiles_display_name_check TO calcurekha_profiles_display_name_check;
ALTER TABLE calcurekha.calcurekha_profiles RENAME CONSTRAINT calquiva_profiles_preferences_check TO calcurekha_profiles_preferences_check;
ALTER TABLE calcurekha.calcurekha_profiles RENAME CONSTRAINT calquiva_profiles_username_check TO calcurekha_profiles_username_check;

ALTER POLICY "CALQUIVA users can read their own user row" ON calcurekha.calcurekha_users RENAME TO "Calcurekha users can read their own user row";
ALTER POLICY "CALQUIVA users can create their own user row" ON calcurekha.calcurekha_users RENAME TO "Calcurekha users can create their own user row";
ALTER POLICY "CALQUIVA users can update their own user row" ON calcurekha.calcurekha_users RENAME TO "Calcurekha users can update their own user row";
ALTER POLICY "CALQUIVA users can delete their own user row" ON calcurekha.calcurekha_users RENAME TO "Calcurekha users can delete their own user row";
ALTER POLICY "CALQUIVA users can read their own profile" ON calcurekha.calcurekha_profiles RENAME TO "Calcurekha users can read their own profile";
ALTER POLICY "CALQUIVA users can create their own profile" ON calcurekha.calcurekha_profiles RENAME TO "Calcurekha users can create their own profile";
ALTER POLICY "CALQUIVA users can update their own profile" ON calcurekha.calcurekha_profiles RENAME TO "Calcurekha users can update their own profile";
ALTER POLICY "CALQUIVA users can delete their own profile" ON calcurekha.calcurekha_profiles RENAME TO "Calcurekha users can delete their own profile";

CREATE OR REPLACE FUNCTION calcurekha.handle_new_auth_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  INSERT INTO calcurekha.calcurekha_users (id)
  VALUES (NEW.id)
  ON CONFLICT (id) DO NOTHING;
  INSERT INTO calcurekha.calcurekha_profiles (user_id, display_name)
  VALUES (
    NEW.id,
    LEFT(COALESCE(NEW.raw_user_meta_data ->> 'display_name', ''), 80)
  )
  ON CONFLICT (user_id) DO NOTHING;
  RETURN NEW;
END;
$$;

ALTER TRIGGER calquiva_users_set_updated_at ON calcurekha.calcurekha_users RENAME TO calcurekha_users_set_updated_at;
ALTER TRIGGER calquiva_profiles_set_updated_at ON calcurekha.calcurekha_profiles RENAME TO calcurekha_profiles_set_updated_at;

COMMENT ON TABLE calcurekha.calcurekha_users IS 'Calcurekha-specific user records; identity is owned by Supabase Auth.';
COMMENT ON TABLE calcurekha.calcurekha_profiles IS 'Calcurekha-specific profile and preference data; isolated from other products.';
COMMENT ON FUNCTION calcurekha.handle_new_auth_user() IS 'Creates Calcurekha user and profile rows after Supabase Auth user creation.';

-- The Auth-owned calquiva_on_auth_user_created trigger is intentionally retained:
-- Supabase manages auth.users ownership. Its function target now points to Calcurekha.
CREATE SCHEMA calquiva AUTHORIZATION postgres;
COMMENT ON SCHEMA calquiva IS 'Legacy compatibility schema. New Calcurekha clients should use the calcurekha schema.';
REVOKE ALL ON SCHEMA calquiva FROM PUBLIC;
REVOKE ALL ON SCHEMA calquiva FROM anon;
REVOKE ALL ON SCHEMA calquiva FROM authenticated;
GRANT USAGE ON SCHEMA calquiva TO authenticated;

CREATE VIEW calquiva.calquiva_users WITH (security_invoker = true) AS
  SELECT id, created_at, updated_at FROM calcurekha.calcurekha_users;
CREATE VIEW calquiva.calquiva_profiles WITH (security_invoker = true) AS
  SELECT user_id, display_name, username, avatar_object_key, preferences, created_at, updated_at
  FROM calcurekha.calcurekha_profiles;

GRANT SELECT, INSERT, UPDATE, DELETE ON calquiva.calquiva_users TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON calquiva.calquiva_profiles TO authenticated;
COMMIT;
