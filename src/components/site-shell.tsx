import { Link, useHydrated } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { useLanguage } from './language';

export function SiteHeader() {
  const { t, ne, toggle } = useLanguage();
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);
  const hydrated = useHydrated();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          Nepal Justice Tracker
          <small>{t('A RECORD. NOT A HEADLINE.', 'अभिलेख। समाचार मात्र होइन।')}</small>
        </Link>
        <nav aria-label={t('Main navigation', 'मुख्य नेभिगेसन')} className={open ? 'nav open' : 'nav'}>
          <Link to="/" activeOptions={{ exact: true }} onClick={() => setOpen(false)}>{t('Home', 'गृहपृष्ठ')}</Link>
          <Link to="/cases" onClick={() => setOpen(false)}>{t('Cases', 'मुद्दा')}</Link>
          <Link to="/laws" onClick={() => setOpen(false)}>{t('Laws', 'कानून')}</Link>
          <Link to="/about" onClick={() => setOpen(false)}>{t('About & rules', 'बारेमा र नियम')}</Link>
          <Link to="/ask" onClick={() => setOpen(false)}>{t('Ask', 'सोध्नुहोस्')} <span className="soon-tag">{t('Soon', 'छिट्टै')}</span></Link>
        </nav>
        <div className="header-controls">
          <div className="language-toggle" role="group" aria-label={t('Language', 'भाषा')}>
            <button type="button" aria-pressed={!ne} onClick={() => { if (ne) toggle(); }}>English</button>
            <button type="button" aria-pressed={ne} onClick={() => { if (!ne) toggle(); }}>नेपाली</button>
          </div>
          {hydrated && (
            <button
              className="theme-button"
              aria-label={dark ? t('Switch to light mode', 'उज्यालो मोड') : t('Switch to dark mode', 'अँध्यारो मोड')}
              onClick={() => setDark(value => !value)}
            >
              {dark ? t('Light', 'उज्यालो') : t('Dark', 'अँध्यारो')}
            </button>
          )}
          <Link className="header-send" to="/send-information">{t('Send information', 'जानकारी पठाउनुहोस्')}</Link>
          <button className="menu-button" onClick={() => setOpen(value => !value)} aria-expanded={open} aria-label={t('Toggle navigation', 'नेभिगेसन खोल्नुहोस्')}>
            {open ? t('Close', 'बन्द') : t('Menu', 'मेनु')}
          </button>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const { t } = useLanguage();
  return (
    <footer className="site-footer page">
      <div>
        <Link to="/" className="footer-brand">Nepal Justice Tracker</Link>
        <p>{t('Statuses come from news reports, not court records. Check before sharing.', 'स्थिति समाचारमा आधारित छन्, अदालतको अभिलेखमा होइनन्। साझा गर्नुअघि जाँच गर्नुहोस्।')}</p>
      </div>
      <section id="helplines" className="helplines" aria-labelledby="helplines-title">
        <h2 id="helplines-title">{t('Need help? Nepal helplines', 'सहायता चाहिन्छ? नेपालका हेल्पलाइन')}</h2>
        <ul>
          <li>{t('Nepal Police', 'नेपाल प्रहरी')}: <a href="tel:100">{t('100', '१००')}</a></li>
          <li>{t('National Women Commission', 'राष्ट्रिय महिला आयोग')}: <a href="tel:1145">{t('1145', '११४५')}</a></li>
          <li>{t('Child Helpline', 'बाल हेल्पलाइन')}: <a href="tel:1098">{t('1098', '१०९८')}</a></li>
        </ul>
      </section>
      <div className="footer-links">
        <Link to="/about">{t('Privacy & rules', 'गोपनीयता र नियम')}</Link>
        <span>{t('Built for accountability.', 'जवाफदेहिताका लागि।')}</span>
      </div>
    </footer>
  );
}
