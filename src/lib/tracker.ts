import { z } from 'zod';
import type { Database } from '@/integrations/supabase/types';
export type Case = Database['public']['Tables']['cases']['Row'] & {needs_recheck: boolean};
export type Law = Database['public']['Tables']['laws']['Row'];
export const sourceUrl = z.string().trim().max(2048).url().refine(v => /^https?:\/\//.test(v), 'Use an http or https source link.');
export const submissionSchema = z.object({type:z.enum(['update','suggest','mistake','feedback']),case_id:z.string().uuid().nullable(),message:z.string().trim().min(1,'Please write a message.').max(1000),source_url:z.union([sourceUrl,z.literal('')]),contact:z.string().trim().max(255),privacy_confirmed:z.literal(true,{error:'Please confirm the privacy rules.'}),trap:z.string().max(200)}).refine(v=>v.type!=='update'||!!v.case_id,{message:'Choose a tracked case.',path:['case_id']});
export function counts(cases: Pick<Case,'status'>[]) { return {final:cases.filter(c=>c.status==='verdict').length,progress:cases.filter(c=>!['verdict','no_update'].includes(c.status)).length,noUpdate:cases.filter(c=>c.status==='no_update').length,total:cases.length}; }
export function needsRecheck(date:string,now:Date) {return now.getTime()-new Date(date+'T00:00:00Z').getTime()>30*86400000;}
export function privacyWarning(text:string) { return /\b(?:[A-Z][a-z]+\s+[A-Z][a-z]+).{0,40}\b(?:accused|victim)\b|\b(?:accused|victim)\b.{0,40}\b[A-Z][a-z]+\s+[A-Z][a-z]+\b|(?:पीडित|आरोपित|अभियुक्त)/u.test(text); }
export const statuses: Record<string,[string,string]>={reported:['Reported','घटना रिपोर्ट'],arrest:['Investigation','अनुसन्धान'],charged:['Charged','अभियोग दायर'],trial:['At trial','सुनुवाइमा'],verdict:['Final verdict','अन्तिम फैसला'],no_update:['No update found','नयाँ जानकारी भेटिएन']};
export const meta=(title:string,description:string)=>({meta:[{title:`${title} | Nepal Justice Tracker`},{name:'description',content:description},{property:'og:title',content:`${title} | Nepal Justice Tracker`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]});
