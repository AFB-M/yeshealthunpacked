ALTER POLICY "Objectives are public" ON public.strategic_objectives
TO anon, authenticated
USING (
  EXISTS (
    SELECT 1 FROM public.sources AS s
    WHERE s.id = strategic_objectives.source_id
      AND s.verification_status = 'verified'::public.verification_status
  )
);
COMMENT ON POLICY "Objectives are public" ON public.strategic_objectives IS 'Public reads require a linked verified source; unlinked, pending and rejected objectives remain private.';