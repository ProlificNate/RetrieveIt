-- ═══════════════════════════════════════════════════════════════
--  RetrieveIt — find_item_matches RPC Function
--  Run this in Supabase Dashboard > SQL Editor
--  REQUIRED: pg_trgm extension must be enabled (it is in schema.sql)
-- ═══════════════════════════════════════════════════════════════

-- This function is called by the matching service via supabaseAdmin.rpc()
-- It compares a given item against all approved active items of the opposite type.
-- Scoring:
--   70% — title fuzzy similarity (pg_trgm)
--   20% — exact category match bonus
--   10% — location fuzzy similarity (pg_trgm)
-- Only results with a combined score > 0.15 are returned.

CREATE OR REPLACE FUNCTION public.find_item_matches(input_item_id TEXT)
RETURNS TABLE(target_id TEXT, similarity_score FLOAT) AS $$
DECLARE
  source_type     TEXT;
  source_title    TEXT;
  source_category TEXT;
  source_location TEXT;
BEGIN
  -- Fetch the source item (no status filter — newly inserted items may not be 'active' yet)
  SELECT type, title, category, location
  INTO source_type, source_title, source_category, source_location
  FROM public.items
  WHERE id = input_item_id;

  IF NOT FOUND THEN
    RETURN; -- Item doesn't exist, return empty
  END IF;

  RETURN QUERY
  SELECT
    i.id AS target_id,
    LEAST(1.0,
      similarity(lower(i.title),    lower(source_title))    * 0.7
      + CASE WHEN i.category = source_category THEN 0.2 ELSE 0.0 END
      + similarity(lower(i.location), lower(source_location)) * 0.1
    )::FLOAT AS similarity_score
  FROM public.items i
  WHERE
    i.id        != input_item_id     -- exclude self
    AND i.type  != source_type       -- opposite type only (lost <-> found)
    AND i.is_approved = true
    AND i.status IN ('active', 'pending_review')
    -- Minimum title similarity gate to avoid random noise
    AND similarity(lower(i.title), lower(source_title)) > 0.1
  ORDER BY similarity_score DESC
  LIMIT 20;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
