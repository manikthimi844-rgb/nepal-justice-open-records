DROP POLICY admin_manage ON public.national_statistics;
CREATE POLICY admin_insert ON public.national_statistics FOR INSERT TO authenticated WITH CHECK ((SELECT public.has_role((SELECT auth.uid()),'admin')));
CREATE POLICY admin_update ON public.national_statistics FOR UPDATE TO authenticated USING ((SELECT public.has_role((SELECT auth.uid()),'admin'))) WITH CHECK ((SELECT public.has_role((SELECT auth.uid()),'admin')));
CREATE POLICY admin_delete ON public.national_statistics FOR DELETE TO authenticated USING ((SELECT public.has_role((SELECT auth.uid()),'admin')));