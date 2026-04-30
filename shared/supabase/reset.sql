-- ═══════════════════════════════════════════════════════════════
--  RetrieveIt — Reset Schema
--  Run this ONLY in development to wipe existing tables 
--  and rerun the fully updated schema.sql.
-- ═══════════════════════════════════════════════════════════════

-- 1. Drop existing tables to clear out old UUID columns and missing fields
DROP TABLE IF EXISTS public.matches CASCADE;
DROP TABLE IF EXISTS public.notifications CASCADE;
DROP TABLE IF EXISTS public.claims CASCADE;
DROP TABLE IF EXISTS public.items CASCADE;
DROP TABLE IF EXISTS public.users CASCADE;

-- 2. Now, completely copy and run the contents of `schema.sql` again.
