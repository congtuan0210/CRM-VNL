-- ============================================================
-- CRM Yến Sào Vĩnh Hưng — Row Level Security (RLS) Policies
-- File: 03_rls_policies.sql
-- ============================================================

-- Bật RLS cho tất cả các bảng
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pipeline_stages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lead_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lead_lists ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lead_list_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.opportunities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;

-- Hàm hỗ trợ kiểm tra Role
CREATE OR REPLACE FUNCTION public.get_user_role()
RETURNS user_role
LANGUAGE sql
SECURITY DEFINER
AS $$
  SELECT role FROM public.profiles WHERE id = auth.uid();
$$;

-- Hàm hỗ trợ lấy danh sách team_id của user hiện tại
CREATE OR REPLACE FUNCTION public.get_user_teams()
RETURNS SETOF uuid
LANGUAGE sql
SECURITY DEFINER
AS $$
  SELECT team_id FROM public.team_members WHERE user_id = auth.uid();
$$;

-- ==========================================
-- BẢNG PROFILES
-- ==========================================
-- Mọi người có thể đọc hồ sơ của nhau (để assign task/lead)
CREATE POLICY "Anyone can view profiles" ON public.profiles FOR SELECT USING (true);

-- User có thể tự update thông tin cơ bản của mình. Admin có thể update mọi người.
CREATE POLICY "Users can update own profile or Admin can update all" ON public.profiles
  FOR UPDATE USING (auth.uid() = id OR public.get_user_role() = 'admin');

-- ==========================================
-- BẢNG TEAMS & TEAM_MEMBERS
-- ==========================================
CREATE POLICY "Anyone can view teams" ON public.teams FOR SELECT USING (true);
CREATE POLICY "Admin can modify teams" ON public.teams FOR ALL USING (public.get_user_role() = 'admin');

CREATE POLICY "Anyone can view team_members" ON public.team_members FOR SELECT USING (true);
CREATE POLICY "Admin can modify team_members" ON public.team_members FOR ALL USING (public.get_user_role() = 'admin');

-- ==========================================
-- BẢNG PIPELINE_STAGES
-- ==========================================
CREATE POLICY "Anyone can view pipeline_stages" ON public.pipeline_stages FOR SELECT USING (true);
CREATE POLICY "Admin can modify pipeline_stages" ON public.pipeline_stages FOR ALL USING (public.get_user_role() = 'admin');

-- ==========================================
-- CHÍNH SÁCH CHUNG CHO DỮ LIỆU NGHIỆP VỤ (Leads, Opportunities, Tasks, Subscriptions)
-- Admin: Thấy toàn bộ
-- Trưởng nhóm (team_leader): Thấy dữ liệu của nhóm mình
-- Sales: Chỉ thấy dữ liệu của mình (owner_id = auth.uid())
-- ==========================================

-- BẢNG LEADS
CREATE POLICY "Leads RLS Policy" ON public.leads FOR ALL USING (
  public.get_user_role() = 'admin' 
  OR (public.get_user_role() = 'team_leader' AND team_id IN (SELECT public.get_user_teams()))
  OR owner_id = auth.uid()
  OR created_by = auth.uid()
);

-- BẢNG OPPORTUNITIES
CREATE POLICY "Opportunities RLS Policy" ON public.opportunities FOR ALL USING (
  public.get_user_role() = 'admin' 
  OR (public.get_user_role() = 'team_leader' AND team_id IN (SELECT public.get_user_teams()))
  OR owner_id = auth.uid()
);

-- BẢNG TASKS
CREATE POLICY "Tasks RLS Policy" ON public.tasks FOR ALL USING (
  public.get_user_role() = 'admin' 
  OR (public.get_user_role() = 'team_leader' AND team_id IN (SELECT public.get_user_teams()))
  OR owner_id = auth.uid()
);

-- BẢNG SUBSCRIPTIONS
CREATE POLICY "Subscriptions RLS Policy" ON public.subscriptions FOR ALL USING (
  public.get_user_role() = 'admin' 
  OR (public.get_user_role() = 'team_leader' AND team_id IN (SELECT public.get_user_teams()))
  OR recorded_by = auth.uid()
  OR lead_id IN (SELECT id FROM public.leads WHERE owner_id = auth.uid())
);

-- ==========================================
-- BẢNG LEAD_TAGS & LEAD_LISTS & LEAD_LIST_MEMBERS
-- ==========================================
CREATE POLICY "Lead tags inherit lead policy" ON public.lead_tags FOR ALL USING (
  lead_id IN (SELECT id FROM public.leads) -- Nhờ RLS của bảng leads, câu query này tự động bị giới hạn
);

CREATE POLICY "Lead lists viewable by team" ON public.lead_lists FOR ALL USING (
  public.get_user_role() = 'admin'
  OR created_by = auth.uid()
);

CREATE POLICY "Lead list members viewable by team" ON public.lead_list_members FOR ALL USING (
  lead_id IN (SELECT id FROM public.leads)
);

-- ==========================================
-- BẢNG ACTIVITY_LOGS
-- ==========================================
-- Mọi người có thể insert logs
CREATE POLICY "Anyone can insert logs" ON public.activity_logs FOR INSERT WITH CHECK (true);

-- Xem log: Admin xem hết, sales/team_leader xem log của mình hoặc liên quan đến entity mình có quyền
CREATE POLICY "View activity logs based on role" ON public.activity_logs FOR SELECT USING (
  public.get_user_role() = 'admin'
  OR user_id = auth.uid()
);
