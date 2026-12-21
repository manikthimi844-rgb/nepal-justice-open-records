import { Link, useRouter, type ErrorComponentProps } from '@tanstack/react-router';
import { useLanguage } from './language';
import { canOpenSource, statuses, type Case } from '@/lib/tracker';

type CaseSource = { id: string; name_en: string; name_ne: string; url: string; verification: string };

export function LoadError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  const { t } = useLanguage();
  return <div className="page inner-page"><h1>{t('Unable to load the tracker', 'ट्र्याकर लोड हुन सकेन')}</h1><button className="button" onClick={() => { router.invalidate(); reset(); }}>{t('Try again', 'फेरि प्रयास गर्नुहोस्')}</button></div>;
}

export function Missing() {
  const { t } = useLanguage();
  return <div className="page inner-page"><h1>{t('Record not found', 'रेकर्ड भेटिएन')}</h1><Link className="source-link" to="/">{t('Go home', 'गृहपृष्ठ')}</Link></div>;
}

export function Badge({ status }: { status: string }) {
  const { t } = useLanguage();
  const words = statuses[status] ?? [status, status];
  return <span className="badge">{t(words[0], words[1])}</span>;
}

export function Progress({ stage }: { stage: number }) {
  const { t } = useLanguage();
  const steps = [['Reported', 'रिपोर्ट'], ['Arrest', 'पक्राउ'], ['Charged', 'अभियोग'], ['Trial', 'सुनुवाइ'], ['Verdict', 'फैसला']];
  return (
    <ol className="progress" aria-label={t('Case progress', 'मुद्दाको प्रगति')}>
      {steps.map(([en, np], index) => (
        <li key={en} className={index <= stage ? 'done' : ''} aria-current={index === stage ? 'step' : undefined}>
          <span className="progress-bar" aria-hidden="true" />
          <small>{t(en!, np!)}</small>
        </li>
      ))}
    </ol>
  );
}

export function CaseCard({ item, sources }: { item: Case; sources: CaseSource[] }) {
  const { ne, t } = useLanguage();
  return (
    <article className="case-card">
      <div className="card-top">
        <span className="case-province">{t(item.province_en, item.province_ne)} {t('Province', 'प्रदेश')}</span>
        <span>{t('Checked', 'जाँच गरिएको')} {formatDate(item.last_checked, ne)}</span>
      </div>
      <h2 className="case-heading"><Link className="case-title" to="/cases/$id" params={{ id: item.id }}>{t(item.code_en, item.code_ne)}</Link></h2>
      <p>{t(item.summary_en, item.summary_ne)}</p>
      <Progress stage={item.stage} />
      <Badge status={item.status} />
      <VerificationNote verified={item.verification === 'verified'} />
      <div className="card-sources">
        <span>{t('Sources', 'स्रोतहरू')}: </span>
        {sources.map((source, index) => <span key={source.id}><SourceLink url={source.url} verification={source.verification}>{t(source.name_en, source.name_ne)}</SourceLink>{index < sources.length - 1 ? ' · ' : ''}</span>)}
      </div>
      <div className="card-bottom">
        <span>{item.needs_recheck || item.verification !== 'verified' ? t('Needs a fresh check', 'पुनः जाँच आवश्यक') : t('Reporting checked; appeals may be unknown', 'समाचार जाँचिएको; पुनरावेदन अज्ञात हुन सक्छ')}</span>
        <Link to="/cases/$id" params={{ id: item.id }}>{t('View case', 'मुद्दा हेर्नुहोस्')}</Link>
      </div>
    </article>
  );
}

export const formatDate = (value: string, ne: boolean) => new Date(value + 'T00:00:00Z').toLocaleDateString(ne ? 'ne-NP' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export function SourceLink({ url, children, verification = 'verified' }: { url: string; children: React.ReactNode; verification?: string }) {
  const {t}=useLanguage();
  if(!canOpenSource(url,verification)) return <span className="citation-unavailable">{children} — {verification==='privacy_withheld'?t('link withheld for privacy','गोपनीयताका लागि लिंक हटाइएको'):verification==='unavailable'?t('link unavailable','लिंक उपलब्ध छैन'):t('link not verified','लिंक पुष्टि भएको छैन')}</span>;
  return <a className="source-link" href={url} target="_blank" rel="noopener noreferrer">{children}</a>;
}

export function VerificationNote({verified}:{verified:boolean}) {
  const {t}=useLanguage();
  return verified?null:<p className="scope-note">{t('Record awaiting source verification. The reported status is not a confirmed current court outcome.','अभिलेखको स्रोत पुष्टि बाँकी छ। उल्लेखित स्थिति हालको पुष्टि भएको अदालतको नतिजा होइन।')}</p>;
}

export function ContentNotice() {
  const { t } = useLanguage();
  return <aside className="content-notice">{t('Content notice: these records concern sexual violence. Names and identifying details are not published.', 'सामग्री सूचना: यी अभिलेख यौन हिंसासम्बन्धी छन्। नाम र पहिचान खुल्ने विवरण प्रकाशित गरिँदैन।')} <a href="#helplines">{t('Get help', 'सहायता लिनुहोस्')}</a></aside>;
}

export function PrivacyNote() {
  const { t } = useLanguage();
  return <div className="privacy-note"><p><strong>{t('People, not identities.', 'व्यक्ति, पहिचान होइन।')}</strong> {t('We track the progress of cases without publishing names or identifying details.', 'हामी नाम वा पहिचान खुल्ने विवरण नदिई मुद्दाको प्रगति ट्र्याक गर्छौँ।')}</p><Link className="source-link" to="/about">{t('Our rules', 'हाम्रा नियम')}</Link></div>;
}
