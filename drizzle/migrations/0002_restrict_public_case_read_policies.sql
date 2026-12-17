DROP POLICY public_read ON public.cases;
CREATE POLICY public_read ON public.cases
  FOR SELECT
  TO anon, authenticated
  USING (
    status IN ('reported', 'arrest', 'charged', 'trial', 'verdict', 'no_update')
  );

DROP POLICY public_read ON public.case_updates;
CREATE POLICY public_read ON public.case_updates
  FOR SELECT
  TO anon, authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM public.cases AS parent_case
      WHERE parent_case.id = case_updates.case_id
        AND parent_case.status IN ('reported', 'arrest', 'charged', 'trial', 'verdict', 'no_update')
    )
  );