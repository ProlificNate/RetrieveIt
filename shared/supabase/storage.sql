-- ═══════════════════════════════════════════════════════════════
--  RetrieveIt — Supabase Storage Bucket Policies
--
--  IMPORTANT: The bucket itself must be created via the Supabase
--  Dashboard (Storage → New Bucket):
--    Name:   item-images
--    Public: true
--
--  After creating the bucket, run this SQL in the SQL Editor
--  to set up the storage access policies.
-- ═══════════════════════════════════════════════════════════════

-- ── item-images bucket policies ───────────────────────────────

-- Allow any authenticated user to upload their own files
CREATE POLICY "item_images_insert_authenticated"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'item-images'
    AND auth.role() = 'authenticated'
  );

-- Allow public read of all images in this bucket
CREATE POLICY "item_images_select_public"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'item-images');

-- Allow users to update/delete only files they own
-- (files are stored under paths starting with their user ID)
CREATE POLICY "item_images_update_own"
  ON storage.objects FOR UPDATE
  USING (
    bucket_id = 'item-images'
    AND public.requesting_user_id() = (storage.foldername(name))[1]
  );

CREATE POLICY "item_images_delete_own"
  ON storage.objects FOR DELETE
  USING (
    bucket_id = 'item-images'
    AND public.requesting_user_id() = (storage.foldername(name))[1]
  );
