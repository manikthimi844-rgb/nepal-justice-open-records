import { createFileRoute, Link } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { trackerQuery } from '@/lib/tracker-query';
import { counts, meta } from '@/lib/tracker';
import { useLanguage } from '@/components/language';
import { CaseCard, LoadError, Missing, PrivacyNote } from '@/components/tracker-ui';

export const Route = createFileRoute('/')({
  head: () => meta('Following the news. Tracking the justice.', 'Follow source-backed case progress and legal developments in Nepal. No names. No speculation.'),
  loader: ({ context }) => context.queryClient.ensureQueryData(trackerQuery()),
  errorComponent: LoadError,
  notFoundComponent: Missing,
  component: Home,
});

function Home() {
  const { data } = useSuspenseQuery(trackerQuery());
  const { t, ne } = useLanguage();
  const n = counts(data.cases);
  const number = (value: number) => ne ? value.toLocaleString('ne-NP') : String(value);

  return (
    <main>
      <section className="home-hero page">
        <h1 className="hero-number">{number(n.final)}</h1>
        <p className="hero-description">{t(`${number(n.final)} of ${number(n.total)} tracked cases have a final verdict.`, `ट्र्याक गरिएका ${number(n.total)} मुद्दामध्ये ${number(n.final)} मा अन्तिम फैसला भएको छ।`)}</p>
        <div className="hero-rule" />
      </section>

      <section className="page overview" aria-label={t('Tracker summary', 'ट्र्याकर सारांश')}>
        <div className="stat-grid">
          <Link to="/cases" search={{ status: 'verdict' }} className="stat"><strong>{number(n.final)}</strong><h2>{t('Final verdict', 'अन्तिम फैसला')}</h2></Link>
          <Link to="/cases" search={{ status: 'in_progress' }} className="stat"><strong>{number(n.progress)}</strong><h2>{t('In progress', 'प्रक्रियामा')}</h2></Link>
          <Link to="/cases" search={{ status: 'no_update' }} className="stat"><strong>{number(n.noUpdate)}</strong><h2>{t('No update found', 'नयाँ जानकारी भेटिएन')}</h2></Link>
        </div>
        <p className="scope-note">{t('These are only cases this site tracks, not national figures.', 'यी यस साइटले ट्र्याक गरेका मुद्दा मात्र हुन्, राष्ट्रिय तथ्याङ्क होइनन्।')}</p>
      </section>

      <section className="page cases-section">
        <div className="section-heading">
          <div><div className="eyebrow">{t('KEEPING THE RECORD OPEN', 'अभिलेख खुला राख्दै')}</div><h2>{t('Cases we’re following', 'हामीले पछ्याइरहेका मुद्दा')}</h2></div>
          <Link to="/cases" className="source-link">{t('All tracked cases', 'सबै ट्र्याक गरिएका मुद्दा')}</Link>
        </div>
        <div className="case-grid">{data.cases.map(item => <CaseCard item={item} sources={data.sources.filter(source => source.case_id === item.id)} key={item.id} />)}</div>
        <PrivacyNote />
      </section>

      <section className="laws-preview page">
        <div className="law-intro">
          <div className="eyebrow">{t('THE LEGAL LANDSCAPE', 'कानूनी परिदृश्य')}</div>
          <h2>{t('What the law says. And what’s still proposed.', 'कानूनले के भन्छ र के अझै प्रस्तावित छ।')}</h2>
          <p>{t('A clear distinction between existing laws, proposed changes, and claims we haven’t been able to verify.', 'विद्यमान कानून, प्रस्तावित परिवर्तन र पुष्टि नभएका दाबीबीच स्पष्ट भिन्नता।')}</p>
          <Link to="/laws" className="source-link">{t('Explore laws & proposals', 'कानून र प्रस्ताव हेर्नुहोस्')}</Link>
        </div>
        <div className="law-teasers">{data.laws.slice(0, 3).map(law => <Link to="/laws" key={law.id}><span className={`law-kind ${law.kind}`}>{law.kind === 'existing' ? t('Existing law', 'विद्यमान कानून') : t('Proposed', 'प्रस्तावित')}</span><h3>{t(law.title_en, law.title_ne)}</h3></Link>)}</div>
      </section>

      <section className="contribute page">
        <div><div className="eyebrow">{t('HELP CLOSE THE INFORMATION GAP', 'जानकारीको खाली ठाउँ भर्न मद्दत गर्नुहोस्')}</div><h2>{t('Have a source? Help us follow up.', 'स्रोत छ? अनुगमनमा मद्दत गर्नुहोस्।')}</h2><p>{t('Share a news report, a court update, or a correction. Every submission is reviewed before publication.', 'समाचार, अदालत अपडेट वा सुधार पठाउनुहोस्। हरेक जानकारी प्रकाशनअघि समीक्षा गरिन्छ।')}</p></div>
        <Link className="button" to="/send-information">{t('Send information', 'जानकारी पठाउनुहोस्')}</Link>
      </section>
    </main>
  );
}
