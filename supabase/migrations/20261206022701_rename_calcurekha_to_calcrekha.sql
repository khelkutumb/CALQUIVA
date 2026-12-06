-- Rename Calcrekha's isolated database namespace and objects without moving or dropping data.
ALTER SCHEMA calcurekha RENAME TO calcrekha;

ALTER TABLE calcrekha.calcurekha_users RENAME TO calcrekha_users;
ALTER TABLE calcrekha.calcurekha_profiles RENAME TO calcrekha_profiles;

ALTER TABLE calcrekha.calcrekha_users RENAME CONSTRAINT calcurekha_users_pkey TO calcrekha_users_pkey;
ALTER TABLE calcrekha.calcrekha_users RENAME CONSTRAINT calcurekha_users_id_fkey TO calcrekha_users_id_fkey;
ALTER TABLE calcrekha.calcrekha_profiles RENAME CONSTRAINT calcurekha_profiles_pkey TO calcrekha_profiles_pkey;
ALTER TABLE calcrekha.calcrekha_profiles RENAME CONSTRAINT calcurekha_profiles_username_key TO calcrekha_profiles_username_key;
ALTER TABLE calcrekha.calcrekha_profiles RENAME CONSTRAINT calcurekha_profiles_user_id_fkey TO calcrekha_profiles_user_id_fkey;
ALTER TABLE calcrekha.calcrekha_profiles RENAME CONSTRAINT calcurekha_profiles_display_name_check TO calcrekha_profiles_display_name_check;
ALTER TABLE calcrekha.calcrekha_profiles RENAME CONSTRAINT calcurekha_profiles_preferences_check TO calcrekha_profiles_preferences_check;
ALTER TABLE calcrekha.calcrekha_profiles RENAME CONSTRAINT calcurekha_profiles_username_check TO calcrekha_profiles_username_check;

ALTER POLICY "Calcurekha users can create their own user row" ON calcrekha.calcrekha_users RENAME TO "Calcrekha users can create their own user row";
ALTER POLICY "Calcurekha users can read their own user row" ON calcrekha.calcrekha_users RENAME TO "Calcrekha users can read their own user row";
ALTER POLICY "Calcurekha users can update their own user row" ON calcrekha.calcrekha_users RENAME TO "Calcrekha users can update their own user row";
ALTER POLICY "Calcurekha users can delete their own user row" ON calcrekha.calcrekha_users RENAME TO "Calcrekha users can delete their own user row";
ALTER POLICY "Calcurekha users can create their own profile" ON calcrekha.calcrekha_profiles RENAME TO "Calcrekha users can create their own profile";
ALTER POLICY "Calcurekha users can read their own profile" ON calcrekha.calcrekha_profiles RENAME TO "Calcrekha users can read their own profile";
ALTER POLICY "Calcurekha users can update their own profile" ON calcrekha.calcrekha_profiles RENAME TO "Calcrekha users can update their own profile";
ALTER POLICY "Calcurekha users can delete their own profile" ON calcrekha.calcrekha_profiles RENAME TO "Calcrekha users can delete their own profile";

ALTER TRIGGER calcurekha_users_set_updated_at ON calcrekha.calcrekha_users RENAME TO calcrekha_users_set_updated_at;
ALTER TRIGGER calcurekha_profiles_set_updated_at ON calcrekha.calcrekha_profiles RENAME TO calcrekha_profiles_set_updated_at;

CREATE OR REPLACE FUNCTION calcrekha.handle_new_auth_user()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO ''
AS $function$
BEGIN
  INSERT INTO calcrekha.calcrekha_users (id) VALUES (NEW.id) ON CONFLICT (id) DO NOTHING;
  INSERT INTO calcrekha.calcrekha_profiles (user_id, display_name)
  VALUES (NEW.id, LEFT(COALESCE(NEW.raw_user_meta_data ->> 'display_name', ''), 80))
  ON CONFLICT (user_id) DO NOTHING;
  RETURN NEW;
END;
$function$;

COMMENT ON SCHEMA calcrekha IS 'Calcrekha application data, isolated from other products in the shared Supabase project.';
COMMENT ON TABLE calcrekha.calcrekha_users IS 'Calcrekha-specific user records; identity is owned by Supabase Auth.';
COMMENT ON TABLE calcrekha.calcrekha_profiles IS 'Calcrekha-specific profile and preference data; isolated from other products.';
