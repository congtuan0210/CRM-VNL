-- ============================================================
-- CRM Yến Sào Vĩnh Hưng — Seed Data Mẫu
-- File: 04_seed_data.sql
-- ============================================================

-- Lưu ý: Trong thực tế, Users phải được tạo thông qua Supabase Auth (auth.users).
-- Script seed data này giả lập việc insert dữ liệu nghiệp vụ sau khi đã có user.
-- Để chạy được file này, cần đảm bảo đã tạo sẵn 3 user trong auth.users với ID bên dưới,
-- HOẶC sử dụng một UUID bất kỳ nếu chỉ test trên local (nhưng bảng profiles có FK constraint với auth.users).
-- Do đó, ta sẽ disable check FK tạm thời hoặc mock user bằng cách tạo thủ công vào bảng profiles nếu bỏ FK.
-- Ở đây, ta giả sử UUID của 3 user (đã được tạo qua Supabase Auth) như sau:

DO $$
DECLARE
  v_admin_id UUID := uuid_generate_v4();
  v_leader_id UUID := uuid_generate_v4();
  v_sales_id UUID := uuid_generate_v4();
  v_team_id UUID := uuid_generate_v4();
  
  -- Leads
  v_lead1_id UUID := uuid_generate_v4();
  v_lead2_id UUID := uuid_generate_v4();
  v_lead3_id UUID := uuid_generate_v4();
  v_lead4_id UUID := uuid_generate_v4();
  v_lead5_id UUID := uuid_generate_v4();
  v_lead6_id UUID := uuid_generate_v4();

  -- Pipeline Stages
  v_stage_new UUID := uuid_generate_v4();
  v_stage_consulting UUID := uuid_generate_v4();
  v_stage_quoted UUID := uuid_generate_v4();
  v_stage_negotiating UUID := uuid_generate_v4();
  v_stage_won UUID := uuid_generate_v4();
  v_stage_lost UUID := uuid_generate_v4();

  -- Opportunities
  v_opp1_id UUID := uuid_generate_v4();
  v_opp2_id UUID := uuid_generate_v4();

BEGIN
  -- 1. Bỏ qua ràng buộc FK tạm thời nếu test trên local (tùy chỉnh), 
  -- Nhưng vì bảng profiles có FK tham chiếu auth.users, ta không insert trực tiếp vào profiles được nếu không có ở auth.users.
  -- => Giải pháp: Ta sẽ KHÔNG insert user bằng SQL tĩnh nếu không biết UID thực tế.
  -- Tuy nhiên, để có "Seed Data Mẫu", ta có thể chèn trực tiếp vào auth.users (nếu chạy bằng superuser)
  
  -- Tạo user trong auth.users (Mô phỏng)
  INSERT INTO auth.users (id, instance_id, email, encrypted_password, aud, role, created_at, updated_at) VALUES 
  (v_admin_id, '00000000-0000-0000-0000-000000000000', 'admin@yensaovinhhung.vn', crypt('password123', gen_salt('bf')), 'authenticated', 'authenticated', NOW(), NOW()),
  (v_leader_id, '00000000-0000-0000-0000-000000000000', 'truongnhom@yensaovinhhung.vn', crypt('password123', gen_salt('bf')), 'authenticated', 'authenticated', NOW(), NOW()),
  (v_sales_id, '00000000-0000-0000-0000-000000000000', 'sales@yensaovinhhung.vn', crypt('password123', gen_salt('bf')), 'authenticated', 'authenticated', NOW(), NOW())
  ON CONFLICT DO NOTHING;

  -- Bảng profiles được trigger tạo tự động, ta update lại thông tin
  UPDATE public.profiles SET full_name = 'Admin Vĩnh Hưng', role = 'admin' WHERE id = v_admin_id;
  UPDATE public.profiles SET full_name = 'Leader Khu Vực 1', role = 'team_leader' WHERE id = v_leader_id;
  UPDATE public.profiles SET full_name = 'Sales Nguyễn Văn A', role = 'sales' WHERE id = v_sales_id;

  -- 2. Teams & Members
  INSERT INTO public.teams (id, name, description, created_by) VALUES
  (v_team_id, 'Đội Kinh Doanh Miền Nam', 'Phụ trách thị trường phía Nam', v_admin_id);

  INSERT INTO public.team_members (team_id, user_id) VALUES
  (v_team_id, v_leader_id),
  (v_team_id, v_sales_id);

  -- 3. Pipeline Stages
  INSERT INTO public.pipeline_stages (id, name, display_name, position, color) VALUES
  (v_stage_new, 'new', 'Mới', 1, '#3F3A33'),
  (v_stage_consulting, 'consulting', 'Đang tư vấn', 2, '#8B8375'),
  (v_stage_quoted, 'quoted', 'Gửi báo giá', 3, '#C89A3D'),
  (v_stage_negotiating, 'negotiating', 'Đàm phán', 4, '#D96C3F'),
  (v_stage_won, 'won', 'Chốt đơn', 5, '#4CAF50'),
  (v_stage_lost, 'lost', 'Thất bại', 6, '#F44336');

  -- 4. Leads (Khách hàng tiềm năng)
  INSERT INTO public.leads (id, full_name, email, phone, company, segment, products, expected_value, owner_id, team_id, created_by) VALUES
  (v_lead1_id, 'Nguyễn Thùy Linh', 'linh.nguyen@huongviet.com', '0901234567', 'Công ty TNHH Thực Phẩm Hương Việt', 'agent', '{refined_nest,cooked_nest}', 280000000, v_sales_id, v_team_id, v_sales_id),
  (v_lead2_id, 'Trần Minh Quân', 'quan.tran@anphat.vn', '0912345678', 'Công ty Cổ phần TM & DV An Phát', 'agent', '{raw_nest,refined_nest}', 450000000, v_leader_id, v_team_id, v_leader_id),
  (v_lead3_id, 'Lê Bảo Anh', 'baoanh.le@gmail.com', '0987654321', NULL, 'vip', '{cooked_nest,refined_nest}', 65000000, v_sales_id, v_team_id, v_sales_id),
  (v_lead4_id, 'Phạm Ngọc Hưng', 'hung.pham@saigonevent.com', '0909999888', 'Công ty TNHH Du Lịch & Sự Kiện Sài Gòn Event', 'agent', '{cooked_nest,refined_nest}', 320000000, v_sales_id, v_team_id, v_sales_id),
  (v_lead5_id, 'Vũ Thu Trang', 'trang.vu@annhien.vn', '0977111222', 'Chuỗi Cửa hàng Đặc sản Miền Trung An Nhiên', 'agent', '{raw_nest,cooked_nest}', 210000000, v_leader_id, v_team_id, v_leader_id),
  (v_lead6_id, 'Đặng Quốc Khánh', 'khanh.dang@yahoo.com', '0933444555', NULL, 'retail', '{cooked_nest,refined_nest}', 35000000, v_sales_id, v_team_id, v_sales_id);

  -- 5. Lead Lists (Phân nhóm/Segment)
  INSERT INTO public.lead_lists (name, description, created_by) VALUES
  ('Đại lý chiến lược miền Nam', 'Doanh nghiệp/chuỗi cửa hàng tại TP.HCM, Bình Dương, Đồng Nai; giá trị dự kiến ≥ 200tr', v_admin_id),
  ('Khách lẻ VIP quà biếu', 'Khách lẻ, đơn dự kiến ≥ 50tr/năm', v_admin_id),
  ('Đại lý mới 90 ngày gần đây', 'Khách mới phân khúc Đại lý trong 90 ngày', v_admin_id);

  -- 6. Opportunities (Cơ hội)
  INSERT INTO public.opportunities (id, title, lead_id, stage_id, expected_value, owner_id, team_id, created_by) VALUES
  (v_opp1_id, 'Hợp đồng đại lý Hương Việt Q3', v_lead1_id, v_stage_consulting, 280000000, v_sales_id, v_team_id, v_sales_id),
  (v_opp2_id, 'Combo quà tặng sự kiện T6', v_lead4_id, v_stage_quoted, 320000000, v_sales_id, v_team_id, v_sales_id);

  -- 7. Tasks (Công việc)
  INSERT INTO public.tasks (title, lead_id, opportunity_id, owner_id, team_id, priority, due_date, status) VALUES
  ('Gọi tư vấn gói đại lý Hương Việt', v_lead1_id, v_opp1_id, v_sales_id, v_team_id, 'high', NOW() + INTERVAL '1 day', 'todo'),
  ('Gửi báo giá combo quà tặng cho Sài Gòn Event', v_lead4_id, v_opp2_id, v_sales_id, v_team_id, 'high', NOW() + INTERVAL '2 days', 'todo'),
  ('Hẹn gặp thử sản phẩm tại cửa hàng An Nhiên', v_lead5_id, NULL, v_leader_id, v_team_id, 'medium', NOW() + INTERVAL '3 days', 'todo'),
  ('Gọi chăm sóc đơn lặp lại tháng 6 cho anh Khánh', v_lead6_id, NULL, v_sales_id, v_team_id, 'medium', NOW() + INTERVAL '5 days', 'todo'),
  ('Gửi catalog sản phẩm mới và ưu đãi VIP cho chị Bảo Anh', v_lead3_id, NULL, v_sales_id, v_team_id, 'low', NOW() + INTERVAL '4 days', 'todo');

END $$;
