import { createFileRoute, Link } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { trackerQuery } from '@/lib/tracker-query';
import { meta, statisticValue } from '@/lib/tracker';
import { useLanguage } from '@/components/language';
import { CaseCard, ContentNotice, LoadError, Missing, PrivacyNote, SourceLink } from '@/components/tracker-ui';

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
  const n = data.totals;
  const national = data.national;
  const hasNational = !!national?.source_url && [national.reported_cases, national.verdict_cases, national.without_verdict_cases, national.minor_victims].some(value => value != null);
  const recent = [...data.cases].sort((x, y) => Number(y.verification === 'verified') - Number(x.verification === 'verified') || y.last_checked.localeCompare(x.last_checked)).slice(0, 6);
  const number = (value: number) => ne ? value.toLocaleString('ne-NP') : String(value);

  return (
    <main>
      <section className="home-hero page">
        <h1 className="hero-title">{t('Tracking public justice records in Nepal, from report to verdict', 'घटनाको रिपोर्टदेखि फैसलासम्म नेपालका सार्वजनिक न्याय अभिलेखको अनुगमन')}</h1>
        <p className="hero-total"><strong>{number(n?.total ?? 0)}</strong> <span>{t('records tracked by this site', 'यस साइटले ट्र्याक गरेका अभिलेख')}</span></p>
        <div className="hero-rule" />
      </section>

      <div className="page"><ContentNotice /></div>

      <section className="page overview" aria-label={t('Tracker summary', 'ट्र्याकर सारांश')}>
        <div className="stat-grid">
          <Link to="/cases" className="stat"><strong>{number(n?.total ?? 0)}</strong><h2>{t('Total tracked records', 'कुल ट्र्याक गरिएका अभिलेख')}</h2></Link>
          <Link to="/cases" search={{ status: 'verdict' }} className="stat"><strong>{number(n?.verdict ?? 0)}</strong><h2>{t('Source-checked reported verdict', 'स्रोत जाँचिएको समाचारमा फैसला')}</h2></Link>
          <div className="stat"><strong>{number(n?.without_verified_verdict ?? 0)}</strong><h2>{t('Checked records without a verified verdict', 'जाँचिएका अभिलेखमा पुष्टि भएको फैसला छैन')}</h2></div>
        </div>
        <p className="scope-note">{t('These are only cases this site tracks, not national figures.', 'यी यस साइटले ट्र्याक गरेका मुद्दा मात्र हुन्, राष्ट्रिय तथ्याङ्क होइनन्।')}</p>
        <p className="scope-note">{t(`${number(n?.awaiting_verification ?? 0)} records await source verification and are excluded from both outcome counts. “No verified verdict” does not prove no judgment exists.`, `${number(n?.awaiting_verification ?? 0)} अभिलेखको स्रोत पुष्टि बाँकी भएकाले दुवै नतिजाको गणनामा समावेश छैनन्। “पुष्टि भएको फैसला छैन” भन्नाले फैसला नै भएको छैन भन्ने प्रमाणित हुँदैन।`)}</p>
      </section>

      {hasNational && (
      <section className="page national-summary" aria-label={t('Nepal-wide rape statistics', 'नेपालभरको बलात्कार तथ्याङ्क')}>
        <div className="eyebrow">{t('OFFICIAL REPORTING · SEPARATE FROM THIS CATALOGUE', 'आधिकारिक प्रतिवेदन · यस सूचीभन्दा अलग')}</div>
        <h2>{t('Nepal-wide rape statistics', 'नेपालभरको बलात्कार तथ्याङ्क')}</h2>
        <p className="scope-note">{national?t(national.period_en,national.period_ne):t('Official reporting year awaiting verification','आधिकारिक प्रतिवेदन वर्ष पुष्टि बाँकी')}</p>
        <div className="stat-grid">
          <div className="stat"><strong>{statisticValue(national?.reported_cases,ne)}</strong><h3>{t('Reported rape cases', 'रिपोर्ट भएका बलात्कार मुद्दा')}</h3></div>
          <div className="stat"><strong>{statisticValue(national?.verdict_cases,ne)}</strong><h3>{t('Cases with a verdict', 'फैसला भएका मुद्दा')}</h3></div>
          <div className="stat"><strong>{statisticValue(national?.without_verdict_cases,ne)}</strong><h3>{t('Cases without a verdict', 'फैसला नभएका मुद्दा')}</h3></div>
        </div>
        <div className="minor-stat"><strong>{statisticValue(national?.minor_victims,ne)}</strong><span>{t('Reported victims under 18 (minors)', 'रिपोर्ट भएका १८ वर्षमुनिका बालबालिका')}</span></div>
        <p className="scope-note">{t('Cases and victims are different units. Unknown is not zero. This is not an all-time total.', 'मुद्दा र पीडितको संख्या फरक मापन हुन्। अज्ञातको अर्थ शून्य होइन। यो अहिलेसम्मको कुल संख्या होइन।')}</p>
        {national&&<p className="scope-note">{t(national.note_en,national.note_ne)}</p>}
        {national?.source_url&&<p className="scope-note"><SourceLink url={national.source_url}>{national.source_name}</SourceLink></p>}
      </section>
      )}

      <section className="page cases-section">
        <div className="section-heading">
          <div><div className="eyebrow">{t('KEEPING THE RECORD OPEN', 'अभिलेख खुला राख्दै')}</div><h2>{t('Cases we’re following', 'हामीले पछ्याइरहेका मुद्दा')}</h2></div>
          <Link to="/cases" className="source-link">{t('All tracked cases', 'सबै ट्र्याक गरिएका मुद्दा')}</Link>
        </div>
        <div className="case-grid">{recent.map(item => <CaseCard item={item} sources={data.sources.filter(source => source.case_id === item.id)} key={item.id} />)}</div>
        <p className="browse-all"><Link to="/cases" className="button">{t('Browse all cases', 'सबै मुद्दा हेर्नुहोस्')}</Link></p>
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
