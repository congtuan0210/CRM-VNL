-- ============================================================
-- CRM Yến Sào Vĩnh Hưng — Schema chính
-- File: 01_schema.sql
-- Chạy trong Supabase SQL Editor (với quyền postgres)
-- ============================================================

-- ────────────────────────────────────────────────────────────
-- 0. EXTENSIONS
-- ────────────────────────────────────────────────────────────
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ────────────────────────────────────────────────────────────
-- 1. ENUM TYPES
-- ────────────────────────────────────────────────────────────
CREATE TYPE user_role AS ENUM ('admin', 'team_leader', 'sales');

CREATE TYPE lead_segment AS ENUM ('retail', 'agent', 'vip');

CREATE TYPE product_interest AS ENUM (
  'raw_nest',      -- Yến thô
  'cooked_nest',   -- Yến chưng
  'refined_nest'   -- Yến tinh chế
);

CREATE TYPE pipeline_stage_name AS ENUM (
  'new',           -- Mới
  'consulting',    -- Đang tư vấn
  'quoted',        -- Gửi báo giá
  'negotiating',   -- Đàm phán
  'won',           -- Chốt đơn
  'lost'           -- Thất bại
);

CREATE TYPE task_status AS ENUM ('todo', 'in_progress', 'done', 'overdue');
CREATE TYPE task_priority AS ENUM ('low', 'medium', 'high');

CREATE TYPE payment_status AS ENUM ('pending', 'paid', 'refunded');
CREATE TYPE payment_method AS ENUM ('cash', 'bank_transfer', 'cod', 'other');

CREATE TYPE activity_type AS ENUM (
  'lead_created', 'lead_updated', 'lead_assigned',
  'opportunity_created', 'opportunity_moved', 'opportunity_won', 'opportunity_lost',
  'task_created', 'task_completed',
  'payment_recorded',
  'note_added',
  'login'
);

-- ────────────────────────────────────────────────────────────
-- 2. BẢNG profiles (1 hồ sơ / 1 user duy nhất)
-- Được trigger tự tạo khi auth.users insert
-- ────────────────────────────────────────────────────────────
CREATE TABLE public.profiles (
  id            UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email         TEXT NOT NULL,
  full_name     TEXT,
  avatar_url    TEXT,
  role          user_role NOT NULL DEFAULT 'sales',
  is_active     BOOLEAN NOT NULL DEFAULT true,
  phone         TEXT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.profiles IS 'Hồ sơ người dùng — 1 hàng / 1 auth.users.id, không trùng';
COMMENT ON COLUMN public.profiles.role IS 'admin | team_leader | sales';

-- ────────────────────────────────────────────────────────────
-- 3. BẢNG teams
-- ────────────────────────────────────────────────────────────
CREATE TABLE public.teams (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name        TEXT NOT NULL,
  description TEXT,
  created_by  UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.teams IS 'Nhóm bán hàng';

-- ────────────────────────────────────────────────────────────
-- 4. BẢNG team_members
-- ────────────────────────────────────────────────────────────
CREATE TABLE public.team_members (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  team_id    UUID NOT NULL REFERENCES public.teams(id) ON DELETE CASCADE,
  user_id    UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  joined_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (team_id, user_id)
);

COMMENT ON TABLE public.team_members IS 'Thành viên nhóm — mỗi user có thể thuộc 1 nhóm';

-- ────────────────────────────────────────────────────────────
-- 5. BẢNG pipeline_stages
-- ────────────────────────────────────────────────────────────
CREATE TABLE public.pipeline_stages (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name         pipeline_stage_name NOT NULL,
  display_name TEXT NOT NULL,  -- tên hiển thị tiếng Việt
  position     SMALLINT NOT NULL,
  color        TEXT,           -- hex color cho kanban column header
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.pipeline_stages IS 'Các giai đoạn quy trình bán hàng (Kanban)';

-- ────────────────────────────────────────────────────────────
-- 6. BẢNG leads (khách hàng tiềm năng / liên hệ)
-- ────────────────────────────────────────────────────────────
CREATE TABLE public.leads (
  id               UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  full_name        TEXT NOT NULL,
  email            TEXT,
  phone            TEXT,
  phone_secondary  TEXT,
  company          TEXT,
  address          TEXT,
  region           TEXT,
  segment          lead_segment NOT NULL DEFAULT 'retail',
  products         product_interest[] DEFAULT '{}',
  expected_value   NUMERIC(18,0) DEFAULT 0,  -- VND
  notes            TEXT,
  owner_id         UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  team_id          UUID REFERENCES public.teams(id) ON DELETE SET NULL,
  created_by       UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.leads IS 'Khách hàng tiềm năng / liên hệ kinh doanh';
COMMENT ON COLUMN public.leads.products IS 'Mảng sản phẩm quan tâm: raw_nest, cooked_nest, refined_nest';

-- ────────────────────────────────────────────────────────────
-- 7. BẢNG lead_tags
-- ────────────────────────────────────────────────────────────
CREATE TABLE public.lead_tags (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  lead_id    UUID NOT NULL REFERENCES public.leads(id) ON DELETE CASCADE,
  tag        TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (lead_id, tag)
);

-- ────────────────────────────────────────────────────────────
-- 8. BẢNG lead_lists (danh sách / segment khách)
-- ────────────────────────────────────────────────────────────
CREATE TABLE public.lead_lists (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name        TEXT NOT NULL,
  description TEXT,
  criteria    JSONB DEFAULT '{}',  -- điều kiện lọc lưu dạng JSON
  created_by  UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Bảng liên kết many-to-many
CREATE TABLE public.lead_list_members (
  list_id    UUID NOT NULL REFERENCES public.lead_lists(id) ON DELETE CASCADE,
  lead_id    UUID NOT NULL REFERENCES public.leads(id) ON DELETE CASCADE,
  added_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (list_id, lead_id)
);

-- ────────────────────────────────────────────────────────────
-- 9. BẢNG opportunities (cơ hội bán hàng — Kanban)
-- ────────────────────────────────────────────────────────────
CREATE TABLE public.opportunities (
  id               UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title            TEXT NOT NULL,
  lead_id          UUID REFERENCES public.leads(id) ON DELETE SET NULL,
  stage_id         UUID NOT NULL REFERENCES public.pipeline_stages(id),
  expected_value   NUMERIC(18,0) DEFAULT 0,
  expected_close   DATE,
  owner_id         UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  team_id          UUID REFERENCES public.teams(id) ON DELETE SET NULL,
  notes            TEXT,
  created_by       UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.opportunities IS 'Cơ hội bán hàng trên Kanban';

-- ────────────────────────────────────────────────────────────
-- 10. BẢNG tasks (công việc)
-- ────────────────────────────────────────────────────────────
CREATE TABLE public.tasks (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title           TEXT NOT NULL,
  description     TEXT,
  lead_id         UUID REFERENCES public.leads(id) ON DELETE SET NULL,
  opportunity_id  UUID REFERENCES public.opportunities(id) ON DELETE SET NULL,
  owner_id        UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  team_id         UUID REFERENCES public.teams(id) ON DELETE SET NULL,
  status          task_status NOT NULL DEFAULT 'todo',
  priority        task_priority NOT NULL DEFAULT 'medium',
  due_date        TIMESTAMPTZ,
  completed_at    TIMESTAMPTZ,
  created_by      UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.tasks IS 'Công việc bán hàng (gọi điện, gửi báo giá, chăm sóc…)';

-- ────────────────────────────────────────────────────────────
-- 11. BẢNG subscriptions / payments (thanh toán)
-- ────────────────────────────────────────────────────────────
CREATE TABLE public.subscriptions (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  lead_id         UUID REFERENCES public.leads(id) ON DELETE SET NULL,
  opportunity_id  UUID REFERENCES public.opportunities(id) ON DELETE SET NULL,
  amount          NUMERIC(18,0) NOT NULL DEFAULT 0,
  status          payment_status NOT NULL DEFAULT 'pending',
  method          payment_method NOT NULL DEFAULT 'bank_transfer',
  paid_at         TIMESTAMPTZ,
  note            TEXT,
  recorded_by     UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  team_id         UUID REFERENCES public.teams(id) ON DELETE SET NULL,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.subscriptions IS 'Ghi nhận thanh toán (tên giữ nguyên subscriptions theo danh sách bảng đã chốt)';

-- ────────────────────────────────────────────────────────────
-- 12. BẢNG activity_logs (nhật ký hoạt động)
-- ────────────────────────────────────────────────────────────
CREATE TABLE public.activity_logs (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id      UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  action       activity_type NOT NULL,
  entity_type  TEXT,           -- 'lead' | 'opportunity' | 'task' | 'payment'
  entity_id    UUID,
  metadata     JSONB DEFAULT '{}',
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.activity_logs IS 'Nhật ký mọi hành động quan trọng trong hệ thống';

-- ────────────────────────────────────────────────────────────
-- 13. INDEXES
-- ────────────────────────────────────────────────────────────

-- profiles
CREATE INDEX idx_profiles_role     ON public.profiles(role);
CREATE INDEX idx_profiles_email    ON public.profiles(email);
CREATE INDEX idx_profiles_active   ON public.profiles(is_active);

-- team_members
CREATE INDEX idx_team_members_user ON public.team_members(user_id);
CREATE INDEX idx_team_members_team ON public.team_members(team_id);

-- leads
CREATE INDEX idx_leads_owner       ON public.leads(owner_id);
CREATE INDEX idx_leads_team        ON public.leads(team_id);
CREATE INDEX idx_leads_segment     ON public.leads(segment);
CREATE INDEX idx_leads_email       ON public.leads(email);
CREATE INDEX idx_leads_phone       ON public.leads(phone);
CREATE INDEX idx_leads_created_at  ON public.leads(created_at DESC);

-- opportunities
CREATE INDEX idx_opp_owner         ON public.opportunities(owner_id);
CREATE INDEX idx_opp_team          ON public.opportunities(team_id);
CREATE INDEX idx_opp_stage         ON public.opportunities(stage_id);
CREATE INDEX idx_opp_lead          ON public.opportunities(lead_id);
CREATE INDEX idx_opp_created_at    ON public.opportunities(created_at DESC);

-- tasks
CREATE INDEX idx_tasks_owner       ON public.tasks(owner_id);
CREATE INDEX idx_tasks_team        ON public.tasks(team_id);
CREATE INDEX idx_tasks_status      ON public.tasks(status);
CREATE INDEX idx_tasks_due_date    ON public.tasks(due_date);
CREATE INDEX idx_tasks_lead        ON public.tasks(lead_id);
CREATE INDEX idx_tasks_opp         ON public.tasks(opportunity_id);

-- subscriptions
CREATE INDEX idx_subs_lead         ON public.subscriptions(lead_id);
CREATE INDEX idx_subs_team         ON public.subscriptions(team_id);
CREATE INDEX idx_subs_status       ON public.subscriptions(status);
CREATE INDEX idx_subs_paid_at      ON public.subscriptions(paid_at DESC);

-- activity_logs
CREATE INDEX idx_act_user          ON public.activity_logs(user_id);
CREATE INDEX idx_act_entity        ON public.activity_logs(entity_type, entity_id);
CREATE INDEX idx_act_created_at    ON public.activity_logs(created_at DESC);

-- ────────────────────────────────────────────────────────────
-- 14. updated_at tự động cập nhật
-- ────────────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER trg_teams_updated_at
  BEFORE UPDATE ON public.teams
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER trg_leads_updated_at
  BEFORE UPDATE ON public.leads
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER trg_lead_lists_updated_at
  BEFORE UPDATE ON public.lead_lists
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER trg_opportunities_updated_at
  BEFORE UPDATE ON public.opportunities
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER trg_tasks_updated_at
  BEFORE UPDATE ON public.tasks
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER trg_subscriptions_updated_at
  BEFORE UPDATE ON public.subscriptions
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
