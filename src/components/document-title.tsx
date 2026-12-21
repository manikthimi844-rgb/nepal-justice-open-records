import { useRouterState } from '@tanstack/react-router';
import { useEffect } from 'react';
import { useLanguage } from './language';

const titles: Record<string, [string, string]> = {
  '/': ['Following the news. Tracking the justice.', 'समाचार पछ्याउँदै, न्यायको अनुगमन'],
  '/cases': ['Tracked cases', 'ट्र्याक गरिएका मुद्दा'],
  '/laws': ['Laws & proposals', 'कानून र प्रस्ताव'],
  '/about': ['About & rules', 'बारेमा र नियम'],
  '/ask': ['Ask', 'सोध्नुहोस्'],
  '/send-information': ['Send information', 'जानकारी पठाउनुहोस्'],
  '/auth': ['Administrator sign in', 'प्रशासक साइन इन'],
  '/admin': ['Administrator inbox', 'प्रशासक इनबक्स'],
};

export function DocumentTitle() {
  const { ne } = useLanguage();
  const path = useRouterState({ select: state => state.location.pathname.replace(/(.)\/$/, '$1') });
  useEffect(() => {
    const words = titles[path] ?? (path.startsWith('/cases/') ? ['Case record', 'मुद्दा अभिलेख'] : ['Page not found', 'पृष्ठ भेटिएन']);
    const title = `${words[ne ? 1 : 0]} | ${ne ? 'नेपाल जस्टिस ट्र्याकर' : 'Nepal Justice Tracker'}`;
    const apply = () => { if (document.title !== title) document.title = title; };
    apply();
    const observer = new MutationObserver(apply);
    observer.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [ne, path]);
  return null;
}
