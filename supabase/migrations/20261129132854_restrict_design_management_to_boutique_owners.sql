-- Limit design and image management to the two existing boutique owner accounts.
-- Public visitors can only read designs that are marked visible.
DO $$
DECLARE p record;
BEGIN
  FOR p IN
    SELECT policyname FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'designs'
  LOOP
    EXECUTE format('DROP POLICY %I ON public.designs', p.policyname);
  END LOOP;

  FOR p IN
    SELECT policyname FROM pg_policies
    WHERE schemaname = 'storage'
      AND tablename = 'objects'
      AND (coalesce(qual, '') ILIKE '%design-images%'
        OR coalesce(with_check, '') ILIKE '%design-images%')
  LOOP
    EXECUTE format('DROP POLICY %I ON storage.objects', p.policyname);
  END LOOP;
END $$;

REVOKE ALL PRIVILEGES ON TABLE public.designs FROM PUBLIC;
REVOKE ALL PRIVILEGES ON TABLE public.designs FROM anon;
GRANT SELECT ON TABLE public.designs TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.designs TO authenticated;

DO $$
DECLARE seq_name text;
BEGIN
  seq_name := pg_get_serial_sequence('public.designs', 'id');
  IF seq_name IS NOT NULL THEN
    EXECUTE format('GRANT USAGE, SELECT ON SEQUENCE %s TO authenticated', seq_name);
  END IF;
END $$;

CREATE POLICY "public_read_visible_designs"
ON public.designs FOR SELECT TO anon
USING (hidden = false);

CREATE POLICY "owners_read_all_designs"
ON public.designs FOR SELECT TO authenticated
USING (auth.uid() IN (
  '350e07e1-28be-4a67-8db5-2243a2dc4812'::uuid,
  'cf33eceb-4a0f-448b-8ab6-99d3b8bd777c'::uuid
));

CREATE POLICY "owners_insert_designs"
ON public.designs FOR INSERT TO authenticated
WITH CHECK (auth.uid() IN (
  '350e07e1-28be-4a67-8db5-2243a2dc4812'::uuid,
  'cf33eceb-4a0f-448b-8ab6-99d3b8bd777c'::uuid
));

CREATE POLICY "owners_update_designs"
ON public.designs FOR UPDATE TO authenticated
USING (auth.uid() IN (
  '350e07e1-28be-4a67-8db5-2243a2dc4812'::uuid,
  'cf33eceb-4a0f-448b-8ab6-99d3b8bd777c'::uuid
))
WITH CHECK (auth.uid() IN (
  '350e07e1-28be-4a67-8db5-2243a2dc4812'::uuid,
  'cf33eceb-4a0f-448b-8ab6-99d3b8bd777c'::uuid
));

CREATE POLICY "owners_delete_designs"
ON public.designs FOR DELETE TO authenticated
USING (auth.uid() IN (
  '350e07e1-28be-4a67-8db5-2243a2dc4812'::uuid,
  'cf33eceb-4a0f-448b-8ab6-99d3b8bd777c'::uuid
));

CREATE POLICY "owners_select_design_images"
ON storage.objects FOR SELECT TO authenticated
USING (
  bucket_id = 'design-images'
  AND auth.uid() IN (
    '350e07e1-28be-4a67-8db5-2243a2dc4812'::uuid,
    'cf33eceb-4a0f-448b-8ab6-99d3b8bd777c'::uuid
  )
);

CREATE POLICY "owners_insert_design_images"
ON storage.objects FOR INSERT TO authenticated
WITH CHECK (
  bucket_id = 'design-images'
  AND auth.uid() IN (
    '350e07e1-28be-4a67-8db5-2243a2dc4812'::uuid,
    'cf33eceb-4a0f-448b-8ab6-99d3b8bd777c'::uuid
  )
);

CREATE POLICY "owners_update_design_images"
ON storage.objects FOR UPDATE TO authenticated
USING (
  bucket_id = 'design-images'
  AND auth.uid() IN (
    '350e07e1-28be-4a67-8db5-2243a2dc4812'::uuid,
    'cf33eceb-4a0f-448b-8ab6-99d3b8bd777c'::uuid
  )
)
WITH CHECK (
  bucket_id = 'design-images'
  AND auth.uid() IN (
    '350e07e1-28be-4a67-8db5-2243a2dc4812'::uuid,
    'cf33eceb-4a0f-448b-8ab6-99d3b8bd777c'::uuid
  )
);

CREATE POLICY "owners_delete_design_images"
ON storage.objects FOR DELETE TO authenticated
USING (
  bucket_id = 'design-images'
  AND auth.uid() IN (
    '350e07e1-28be-4a67-8db5-2243a2dc4812'::uuid,
    'cf33eceb-4a0f-448b-8ab6-99d3b8bd777c'::uuid
  )
);
