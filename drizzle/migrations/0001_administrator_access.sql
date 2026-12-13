CREATE TABLE public.admin_invites(email text PRIMARY KEY);
GRANT ALL ON public.admin_invites TO service_role; ALTER TABLE public.admin_invites ENABLE ROW LEVEL SECURITY;
INSERT INTO public.admin_invites VALUES ('c12383578@gmail.com');
CREATE FUNCTION public.assign_invited_admin() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ BEGIN IF NEW.email_confirmed_at IS NOT NULL AND EXISTS(SELECT 1 FROM public.admin_invites WHERE email=lower(NEW.email)) THEN INSERT INTO public.user_roles(user_id,role) VALUES(NEW.id,'admin') ON CONFLICT DO NOTHING; END IF; RETURN NEW; END $$;
REVOKE EXECUTE ON FUNCTION public.assign_invited_admin() FROM public,anon,authenticated;
CREATE TRIGGER assign_invited_admin AFTER INSERT OR UPDATE OF email_confirmed_at,email ON auth.users FOR EACH ROW EXECUTE FUNCTION public.assign_invited_admin();
INSERT INTO public.user_roles(user_id,role) SELECT id,'admin' FROM auth.users WHERE lower(email)='c12383578@gmail.com' AND email_confirmed_at IS NOT NULL ON CONFLICT DO NOTHING;