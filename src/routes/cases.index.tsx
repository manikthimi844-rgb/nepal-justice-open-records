import { createFileRoute } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { trackerQuery } from '@/lib/tracker-query';
import { meta, statuses } from '@/lib/tracker';
import { CaseCard, ContentNotice, LoadError, Missing } from '@/components/tracker-ui';
import { useLanguage } from '@/components/language';

export const Route = createFileRoute('/cases/')({
  validateSearch: z.object({ status: z.string().optional(), province: z.string().optional(), q: z.string().optional() }),
  head: () => meta('Tracked cases', 'Source-backed case progress, filtered by status and province.'),
  loader: ({ context }) => context.queryClient.ensureQueryData(trackerQuery()),
  errorComponent: LoadError,
  notFoundComponent: Missing,
  component: Cases,
});

function Cases() {
  const { data } = useSuspenseQuery(trackerQuery());
  const { t } = useLanguage();
  const { status, province, q } = Route.useSearch();
  const navigate = Route.useNavigate();
  const needle = (q ?? '').trim().toLowerCase();
  const filtered = data.cases.filter(item => (!needle || [item.province_en, item.province_ne, item.summary_en, item.summary_ne, item.code_en, item.code_ne].join(' ').toLowerCase().includes(needle)) && (!status || item.status === status || (status === 'in_progress' && !['verdict', 'no_update'].includes(item.status))) && (!province || item.province_en === province));

  return (
    <main className="page inner-page">
      <div className="eyebrow">{t('THE PUBLIC RECORD', 'सार्वजनिक अभिलेख')}</div>
      <h1>{t('Tracked cases', 'ट्र्याक गरिएका मुद्दा')}</h1>
      <p className="page-description">{t('Following the process. Not making accusations.', 'प्रक्रियाको अनुगमन। आरोप होइन।')}</p>
      <ContentNotice />
      <label className="search-field">{t('Search by district, province or summary', 'जिल्ला, प्रदेश वा विवरणबाट खोज्नुहोस्')}<input type="search" value={q ?? ''} maxLength={100} onChange={event => navigate({ search: previous => ({ ...previous, q: event.target.value || undefined }), replace: true, resetScroll: false })} /></label>
      <div className="filters">
        <label>{t('Status', 'स्थिति')}<select value={status ?? ''} onChange={event => navigate({ search: previous => ({ ...previous, status: event.target.value || undefined }) })}><option value="">{t('All statuses', 'सबै स्थिति')}</option><option value="in_progress">{t('In progress', 'प्रक्रियामा')}</option>{Object.entries(statuses).map(([key, label]) => <option value={key} key={key}>{t(label[0], label[1])}</option>)}</select></label>
        <label>{t('Province', 'प्रदेश')}<select value={province ?? ''} onChange={event => navigate({ search: previous => ({ ...previous, province: event.target.value || undefined }) })}><option value="">{t('All provinces', 'सबै प्रदेश')}</option>{['Koshi', 'Madhesh', 'Bagmati', 'Gandaki', 'Lumbini', 'Karnali', 'Sudurpashchim'].map((provinceName, index) => <option key={provinceName} value={provinceName}>{t(provinceName, ['कोशी', 'मधेश', 'बागमती', 'गण्डकी', 'लुम्बिनी', 'कर्णाली', 'सुदूरपश्चिम'][index]!)}</option>)}</select></label>
        <span>{t(`${filtered.length} cases`, `${filtered.length.toLocaleString('ne-NP')} मुद्दा`)}</span>
      </div>
      <div className="case-grid">{filtered.map(item => <CaseCard item={item} sources={data.sources.filter(source => source.case_id === item.id)} key={item.id} />)}</div>
      {!filtered.length && <div className="empty-state">{t('No tracked cases match these filters.', 'यी फिल्टरमा कुनै मुद्दा भेटिएन।')}</div>}
      <p className="scope-note">{t('These are only cases this site tracks, not national figures.', 'यी यस साइटले ट्र्याक गरेका मुद्दा मात्र हुन्, राष्ट्रिय तथ्याङ्क होइनन्।')}</p>
    </main>
  );
}
