CREATE OR REPLACE FUNCTION calquiva.handle_new_auth_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  INSERT INTO calquiva.calquiva_users (id)
  VALUES (NEW.id)
  ON CONFLICT (id) DO NOTHING;

  INSERT INTO calquiva.calquiva_profiles (user_id, display_name)
  VALUES (
    NEW.id,
    LEFT(COALESCE(NEW.raw_user_meta_data ->> 'display_name', ''), 80)
  )
  ON CONFLICT (user_id) DO NOTHING;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS calquiva_on_auth_user_created ON auth.users;
CREATE TRIGGER calquiva_on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW
EXECUTE FUNCTION calquiva.handle_new_auth_user();

CREATE OR REPLACE FUNCTION calquiva.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS calquiva_users_set_updated_at ON calquiva.calquiva_users;
CREATE TRIGGER calquiva_users_set_updated_at
BEFORE UPDATE ON calquiva.calquiva_users
FOR EACH ROW
EXECUTE FUNCTION calquiva.set_updated_at();

DROP TRIGGER IF EXISTS calquiva_profiles_set_updated_at ON calquiva.calquiva_profiles;
CREATE TRIGGER calquiva_profiles_set_updated_at
BEFORE UPDATE ON calquiva.calquiva_profiles
FOR EACH ROW
EXECUTE FUNCTION calquiva.set_updated_at();
