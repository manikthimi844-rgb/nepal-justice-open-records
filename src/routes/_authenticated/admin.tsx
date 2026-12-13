import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { getInbox } from '@/lib/tracker.functions';
import { supabase } from '@/integrations/supabase/client';
import { meta } from '@/lib/tracker';
import { useLanguage } from '@/components/language';
export const Route = createFileRoute('/_authenticated/admin')({head: () => meta('Administrator inbox', 'Private information awaiting editorial review.'), component: Admin});
function Admin() {
  const { t } = useLanguage();
  const fetchInbox = useServerFn(getInbox);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const inbox = useQuery({queryKey: ['inbox'], queryFn: () => fetchInbox()});
  return <main className="page inner-page"><div className="admin-header"><h1>{t('Private inbox', 'निजी इनबक्स')}</h1><button className="text-button" onClick={async () => {await queryClient.cancelQueries(); queryClient.clear(); await supabase.auth.signOut(); await navigate({to: '/auth', replace: true});}}>{t('Sign out', 'साइन आउट')}</button></div><p className="page-description">{t('Submissions are private. Editorial review and editing controls are not finished yet.', 'जानकारी निजी छन्। सम्पादकीय समीक्षा र सम्पादन सुविधा अझै पूरा भएका छैनन्।')}</p>{inbox.isPending && <p>{t('Loading…', 'लोड हुँदै…')}</p>}{inbox.isError && <p role="alert">{t('The inbox could not load.', 'इनबक्स लोड भएन।')}</p>}{inbox.data?.map(item => <article className="inbox-card" key={item.id}><small>{item.created_at.slice(0, 10)} · {item.status}</small><p>{item.message}</p>{item.source_url && <a className="source-link" href={item.source_url} target="_blank" rel="noopener noreferrer">{t('Read source', 'स्रोत पढ्नुहोस्')}</a>}{item.contact && <p>{t('Private contact', 'निजी सम्पर्क')}: {item.contact}</p>}</article>)}</main>;
}
