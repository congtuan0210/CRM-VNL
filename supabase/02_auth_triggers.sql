-- ============================================================
-- CRM Yến Sào Vĩnh Hưng — Auth & Triggers
-- File: 02_auth_triggers.sql
-- ============================================================

-- Function để xử lý khi có user mới đăng ký qua Supabase Auth
-- Tự động tạo một record bên bảng public.profiles
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  is_first_user boolean;
BEGIN
  -- Kiểm tra xem đây có phải user đầu tiên trong hệ thống không
  -- Nếu là user đầu tiên, cấp quyền 'admin', ngược lại mặc định là 'sales'
  SELECT count(*) = 0 INTO is_first_user FROM public.profiles;

  INSERT INTO public.profiles (id, email, full_name, avatar_url, role)
  VALUES (
    new.id,
    new.email,
    COALESCE(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
    new.raw_user_meta_data->>'avatar_url',
    CASE WHEN is_first_user THEN 'admin'::user_role ELSE 'sales'::user_role END
  );
  
  RETURN new;
END;
$$;

-- Trigger chạy sau khi insert vào bảng auth.users
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Trigger update bảng profiles nếu email ở auth.users thay đổi
CREATE OR REPLACE FUNCTION public.handle_user_update()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  UPDATE public.profiles
  SET email = new.email
  WHERE id = new.id;
  RETURN new;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_updated ON auth.users;
CREATE TRIGGER on_auth_user_updated
  AFTER UPDATE OF email ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_user_update();
