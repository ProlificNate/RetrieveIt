-- ═══════════════════════════════════════════════════════════════
--  RetrieveIt — Supabase PostgreSQL Schema
--  Run this in the Supabase SQL Editor (Dashboard > SQL Editor)
-- ═══════════════════════════════════════════════════════════════

-- Enable required extensions
DROP TABLE IF EXISTS public.matches CASCADE;
DROP TABLE IF EXISTS public.notifications CASCADE;
DROP TABLE IF EXISTS public.claims CASCADE;
DROP TABLE IF EXISTS public.items CASCADE;
DROP TABLE IF EXISTS public.users CASCADE;

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
DROP TABLE IF EXISTS public.matches CASCADE;
DROP TABLE IF EXISTS public.notifications CASCADE;
DROP TABLE IF EXISTS public.claims CASCADE;
DROP TABLE IF EXISTS public.items CASCADE;
DROP TABLE IF EXISTS public.users CASCADE;

CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- ─────────────────────────────────────────────
--  HELPER FUNCTIONS for Clerk
-- ─────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.requesting_user_id()
RETURNS TEXT AS $$
  SELECT (auth.jwt() ->> 'sub')::TEXT;
$$ LANGUAGE SQL STABLE;

-- ─────────────────────────────────────────────
--  TABLES
-- ─────────────────────────────────────────────

-- USERS (matches Clerk user_id string)
CREATE TABLE IF NOT EXISTS public.users (
  id            TEXT PRIMARY KEY,             -- matches Clerk user_id string
  email         TEXT UNIQUE NOT NULL,
  full_name     TEXT,
  avatar_url    TEXT,
  role          TEXT NOT NULL DEFAULT 'user'
                  CHECK (role IN ('user', 'admin')),
  is_suspended  BOOLEAN NOT NULL DEFAULT FALSE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ITEMS
CREATE TABLE IF NOT EXISTS public.items (
  id            TEXT PRIMARY KEY DEFAULT uuid_generate_v4()::TEXT,
  user_id       TEXT NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  type          TEXT NOT NULL CHECK (type IN ('lost', 'found')),
  title         TEXT NOT NULL,
  description   TEXT,
  category      TEXT NOT NULL CHECK (category IN (
                  'Electronics', 'Keys', 'Clothing', 'Bags', 'Documents',
                  'Jewelry', 'Accessories', 'Sports', 'Books', 'Other'
                )),
  location      TEXT NOT NULL,
  latitude      FLOAT,
  longitude     FLOAT,
  date_occurred DATE NOT NULL,
  image_url     TEXT,
  status        TEXT NOT NULL DEFAULT 'pending_review'
                  CHECK (status IN ('pending_review', 'active', 'resolved', 'rejected')),
  is_approved   BOOLEAN NOT NULL DEFAULT FALSE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- CLAIMS
CREATE TABLE IF NOT EXISTS public.claims (
  id            TEXT PRIMARY KEY DEFAULT uuid_generate_v4()::TEXT,
  item_id       TEXT NOT NULL REFERENCES public.items(id) ON DELETE CASCADE,
  claimant_id   TEXT NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  message       TEXT,
  status        TEXT NOT NULL DEFAULT 'pending'
                  CHECK (status IN ('pending', 'approved', 'rejected')),
  admin_note    TEXT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(item_id, claimant_id)
);

-- NOTIFICATIONS
CREATE TABLE IF NOT EXISTS public.notifications (
  id            TEXT PRIMARY KEY DEFAULT uuid_generate_v4()::TEXT,
  user_id       TEXT NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  type          TEXT NOT NULL CHECK (type IN (
                  'claim_received', 'claim_approved', 'claim_rejected',
                  'item_approved', 'item_rejected', 'match_found'
                )),
  title         TEXT NOT NULL,
  body          TEXT,
  item_id       TEXT REFERENCES public.items(id) ON DELETE SET NULL,
  claim_id      TEXT REFERENCES public.claims(id) ON DELETE SET NULL,
  is_read       BOOLEAN NOT NULL DEFAULT FALSE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- MATCHES
CREATE TABLE IF NOT EXISTS public.matches (
  id              TEXT PRIMARY KEY DEFAULT uuid_generate_v4()::TEXT,
  lost_item_id    TEXT NOT NULL REFERENCES public.items(id) ON DELETE CASCADE,
  found_item_id   TEXT NOT NULL REFERENCES public.items(id) ON DELETE CASCADE,
  score           FLOAT NOT NULL CHECK (score >= 0 AND score <= 1),
  status          TEXT NOT NULL DEFAULT 'pending'
                    CHECK (status IN ('pending', 'confirmed', 'dismissed')),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(lost_item_id, found_item_id)
);

-- ─────────────────────────────────────────────
--  ROW LEVEL SECURITY (RLS)
-- ─────────────────────────────────────────────

ALTER TABLE public.users        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.items        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.claims       ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.matches      ENABLE ROW LEVEL SECURITY;

-- ── USERS Policies
CREATE POLICY "users_select_own" ON public.users FOR SELECT USING (public.requesting_user_id() = id);
CREATE POLICY "users_insert_own" ON public.users FOR INSERT WITH CHECK (public.requesting_user_id() = id);
CREATE POLICY "users_update_own" ON public.users FOR UPDATE USING (public.requesting_user_id() = id) WITH CHECK (public.requesting_user_id() = id);
CREATE POLICY "users_delete_own" ON public.users FOR DELETE USING (public.requesting_user_id() = id);

-- ── ITEMS Policies
CREATE POLICY "items_select_approved" ON public.items FOR SELECT USING (is_approved = true);
CREATE POLICY "items_select_own" ON public.items FOR SELECT USING (public.requesting_user_id() = user_id);
CREATE POLICY "items_insert_authenticated" ON public.items FOR INSERT WITH CHECK (public.requesting_user_id() = user_id);
CREATE POLICY "items_update_own" ON public.items FOR UPDATE USING (public.requesting_user_id() = user_id);
CREATE POLICY "items_delete_own" ON public.items FOR DELETE USING (public.requesting_user_id() = user_id);

-- ── CLAIMS Policies
CREATE POLICY "claims_select_involved" ON public.claims FOR SELECT USING (
  claimant_id = public.requesting_user_id() OR item_id IN (SELECT id FROM public.items WHERE user_id = public.requesting_user_id())
);
CREATE POLICY "claims_insert_authenticated" ON public.claims FOR INSERT WITH CHECK (public.requesting_user_id() = claimant_id);

-- ── NOTIFICATIONS Policies
CREATE POLICY "notifications_own" ON public.notifications FOR ALL USING (user_id = public.requesting_user_id());

-- ── MATCHES Policies
CREATE POLICY "matches_select_involved" ON public.matches FOR SELECT USING (
  lost_item_id IN (SELECT id FROM public.items WHERE user_id = public.requesting_user_id()) OR 
  found_item_id IN (SELECT id FROM public.items WHERE user_id = public.requesting_user_id())
);

-- (Duplicate policy blocks removed — policies already defined above)

-- ─────────────────────────────────────────────
--  STORAGE BUCKETS
-- ─────────────────────────────────────────────

-- Run these in Storage > Buckets or via the Dashboard API:
-- 1. Create bucket: item-images (public: true)
-- 2. Create bucket: proof-images (public: false)

-- Storage RLS policies (add via Dashboard > Storage > Policies):
-- item-images: Allow authenticated users to upload
-- item-images: Allow public read
-- proof-images: Allow claimant to upload/read their own proof images

-- ─────────────────────────────────────────────
--  REALTIME
-- ─────────────────────────────────────────────

-- Enable Realtime for relevant tables (via Dashboard > Database > Replication):
-- ✓ notifications
-- ✓ claims
-- ✓ items

-- ─────────────────────────────────────────────
--  HELPER FUNCTIONS
-- ─────────────────────────────────────────────

-- Get dashboard stats (admin use)
CREATE OR REPLACE FUNCTION public.get_dashboard_stats()
RETURNS JSON AS $$
DECLARE
  result JSON;
BEGIN
  SELECT json_build_object(
    'total_users',     (SELECT COUNT(*) FROM public.users),
    'total_lost',      (SELECT COUNT(*) FROM public.items WHERE type = 'lost' AND is_approved = true),
    'total_found',     (SELECT COUNT(*) FROM public.items WHERE type = 'found' AND is_approved = true),
    'total_resolved',  (SELECT COUNT(*) FROM public.items WHERE status = 'resolved'),
    'pending_claims',  (SELECT COUNT(*) FROM public.claims WHERE status = 'pending'),
    'pending_items',   (SELECT COUNT(*) FROM public.items WHERE status = 'pending_review')
  ) INTO result;
  RETURN result;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Get monthly stats for charts
CREATE OR REPLACE FUNCTION public.get_monthly_stats(months_back INT DEFAULT 12)
RETURNS TABLE(
  month         TEXT,
  lost_count    BIGINT,
  found_count   BIGINT,
  resolved_count BIGINT
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    TO_CHAR(DATE_TRUNC('month', created_at), 'YYYY-MM') AS month,
    COUNT(*) FILTER (WHERE type = 'lost')     AS lost_count,
    COUNT(*) FILTER (WHERE type = 'found')    AS found_count,
    COUNT(*) FILTER (WHERE status = 'resolved') AS resolved_count
  FROM public.items
  WHERE created_at >= NOW() - (months_back || ' months')::INTERVAL
    AND is_approved = true
  GROUP BY DATE_TRUNC('month', created_at)
  ORDER BY DATE_TRUNC('month', created_at);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
