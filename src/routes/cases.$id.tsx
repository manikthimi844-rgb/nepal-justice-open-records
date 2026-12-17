import {createFileRoute,Link,notFound} from '@tanstack/react-router';
import {useSuspenseQuery} from '@tanstack/react-query';
import {z} from 'zod';
import {trackerQuery} from '@/lib/tracker-query';
import {meta} from '@/lib/tracker';
import {Badge,Progress,SourceLink,formatDate,LoadError,Missing,VerificationNote} from '@/components/tracker-ui';
import {useLanguage} from '@/components/language';
export const Route=createFileRoute('/cases/$id')({head:()=>meta('Case record','Follow case progress, dated updates and linked news sources.'),loader:async({context,params})=>{if(!z.string().guid().safeParse(params.id).success)throw notFound();const data=await context.queryClient.ensureQueryData(trackerQuery());const c=data.cases.find(c=>c.id===params.id);if(!c)throw notFound();return c;},errorComponent:LoadError,notFoundComponent:Missing,component:Detail});
function Detail(){
  const {id}=Route.useParams();
  const {data}=useSuspenseQuery(trackerQuery());
  const c=data.cases.find(c=>c.id===id)!;
  const {t,ne}=useLanguage();
  const updates=data.updates.filter(u=>u.case_id===id);
  return <main className="page inner-page detail">
    <Link to="/cases" className="text-button">{t('All tracked cases','सबै मुद्दा')}</Link>
    <div className="eyebrow mt-10">{t(c.province_en,c.province_ne)}</div>
    <h1>{t(c.code_en,c.code_ne)}</h1>
    <Badge status={c.status}/>
    <VerificationNote verified={c.verification==='verified'}/>
    <h2>{t('What happened and where the case stands','के भयो र मुद्दा कुन अवस्थामा छ')}</h2>
    <p className="detail-summary">{t(c.summary_en,c.summary_ne)}</p>
    <Progress stage={c.stage}/>
    <p className="scope-note">{t('The track shows reported milestones, not proof of guilt or a final appeal outcome.','सूचकले समाचारमा उल्लेखित चरण देखाउँछ, दोष प्रमाणित भएको वा अन्तिम पुनरावेदनको नतिजा होइन।')}</p>
    <p className="scope-note">{t('Last checked','पछिल्लो जाँच')}: {formatDate(c.last_checked,ne)} {c.needs_recheck&&t(' · Needs a fresh check',' · पुनः जाँच आवश्यक')}</p>
    <h2>{t('Sources','स्रोतहरू')}</h2>
    <p className="scope-note">{t('Broken, unchecked and identifying links are not clickable. A citation is not an endorsement of a publisher’s privacy practices.','बिग्रिएका, पुष्टि नभएका र पहिचान खुलाउने लिंक खोल्न मिल्दैन। स्रोत उल्लेख गर्नु प्रकाशकको गोपनीयता व्यवहारको समर्थन होइन।')}</p>
    <div className="source-list">{data.sources.filter(s=>s.case_id===id).map(s=><SourceLink url={s.url} verification={s.verification} key={s.id}>{t(s.name_en,s.name_ne)}</SourceLink>)}</div>
    <h2>{t('Updates','अपडेटहरू')}</h2>
    {updates.length?<div className="timeline">{updates.map(u=><article key={u.id}>
      <time>{formatDate(u.date,ne)}</time>
      <p>{t(u.text_en,u.text_ne)}</p>
      {u.source_verification!=='verified'&&<p className="scope-note">{t('Citation not publicly verified; treat this update as awaiting review.','स्रोत सार्वजनिक रूपमा पुष्टि भएको छैन; यो अपडेटको समीक्षा बाँकी छ।')}</p>}
      <SourceLink url={u.source_url} verification={u.source_verification}>{t('Read source','स्रोत पढ्नुहोस्')}</SourceLink>
    </article>)}</div>:<div className="empty-state">{t('No additional dated updates have been published.','थप मितिसहित अपडेट प्रकाशित भएका छैनन्।')}</div>}
    <Link className="button" to="/send-information" search={{case:id}}>{t('Send information about this case','यस मुद्दाबारे जानकारी पठाउनुहोस्')}</Link>
  </main>;
}
