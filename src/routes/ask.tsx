import {createFileRoute} from '@tanstack/react-router';
import {MessageCircle} from 'lucide-react';
import {meta} from '@/lib/tracker';
import {useLanguage} from '@/components/language';
export const Route=createFileRoute('/ask')({head:()=>meta('Ask','Coming soon. No AI chat is available yet.'),component:Ask});
function Ask(){const {t}=useLanguage();return <main className="page inner-page coming-soon"><MessageCircle size={34}/><div className="eyebrow">{t('ASK THE TRACKER','ट्र्याकरलाई सोध्नुहोस्')}</div><h1>{t('Coming soon.','छिट्टै आउँदैछ।')}</h1><p>{t('A space for questions. For now, explore the case records and their original sources.','प्रश्नका लागि एक ठाउँ। अहिलेका लागि मुद्दाका अभिलेख र तिनका मूल स्रोत हेर्नुहोस्।')}</p></main>;}
