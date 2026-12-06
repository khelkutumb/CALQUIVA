-- Finalize the Calcrekha database identity without moving or deleting data.
-- The application schema and tables were renamed in the preceding applied migration.
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM pg_trigger
    WHERE tgrelid = 'auth.users'::regclass
      AND tgname = 'calquiva_on_auth_user_created'
  ) THEN
    ALTER TRIGGER calquiva_on_auth_user_created ON auth.users
      RENAME TO calcrekha_on_auth_user_created;
  END IF;
END
$$;

COMMENT ON SCHEMA calcrekha IS
  'Calcrekha application data, isolated from other products in the shared Supabase project.';
COMMENT ON TABLE calcrekha.calcrekha_users IS
  'Calcrekha-specific user records; identity is owned by Supabase Auth.';
COMMENT ON TABLE calcrekha.calcrekha_profiles IS
  'Calcrekha-specific profile and preference data; isolated from other products.';
COMMENT ON FUNCTION calcrekha.handle_new_auth_user() IS
  'Creates Calcrekha user and profile rows after Supabase Auth user creation.';
