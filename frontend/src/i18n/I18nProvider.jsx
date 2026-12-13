import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import en from './en';
import ar from './ar';
const dictionaries = { en, ar };
const I18nContext = createContext(null);
const LANG_STORAGE_KEY = 'hakeem.lang';

/** Stored choice first, otherwise Arabic if any device preferred language is Arabic. */
function detectInitialLang() {
  if (typeof window !== 'undefined') {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'ar' || saved === 'en') return saved;
  }
  const prefs = typeof navigator === 'undefined' ? [] : navigator.languages?.length ? navigator.languages : [navigator.language];
  return prefs.some((l) => String(l).toLowerCase().startsWith('ar')) ? 'ar' : 'en';
}

function lookup(dict, key) {
  const v = key.split('.').reduce((o, k) => o?.[k], dict);
  return typeof v === 'string' ? v : key;
}

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(detectInitialLang);
  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  // Latin digits in Arabic UI keep prices/phones scannable; month/day names stay Arabic.
  const locale = lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB';

  const setLang = (next) => {
    const target = next === 'ar' || next === 'en' ? next : lang === 'ar' ? 'en' : 'ar';
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(LANG_STORAGE_KEY, target);
    }
    setLangState(target);
  };

  const toggleLang = () => setLang(lang === 'ar' ? 'en' : 'ar');

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.title = lang === 'ar' ? 'حكيم | صحتك أسهل' : 'Hakeem | Your Smart Healthcare Companion';
  }, [lang, dir]);

  // Follow the device only if the user has not chosen a language manually.
  useEffect(() => {
    const onChange = () => {
      if (window.localStorage.getItem(LANG_STORAGE_KEY)) return;
      const prefs = navigator.languages?.length ? navigator.languages : [navigator.language];
      setLangState(prefs.some((l) => String(l).toLowerCase().startsWith('ar')) ? 'ar' : 'en');
    };
    window.addEventListener('languagechange', onChange);
    return () => window.removeEventListener('languagechange', onChange);
  }, []);

  const value = useMemo(() => {
    const dict = dictionaries[lang];
    const t = (key, vars) => {
      let s = lookup(dict, key);
      if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
      return s;
    };
    const nf = new Intl.NumberFormat(locale);
    const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });
    return {
      lang,
      setLang,
      toggleLang,
      dir,
      t,
      dict,
      locale,
      l: (v) => (v ? v[lang] || v.en : ''),
      fmtMoney: (n) => `${nf.format(n)} ${dict.common.egp}`,
      fmtNumber: (n, digits = 0) => new Intl.NumberFormat(locale, { maximumFractionDigits: digits }).format(n),
      fmtDate: (iso, opts) =>
        new Intl.DateTimeFormat(locale, opts ?? { weekday: 'short', day: 'numeric', month: 'short' }).format(new Date(iso)),
      fmtTime: (iso) => new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit' }).format(new Date(iso)),
      fmtRelative: (iso) => {
        const diffMin = Math.round((new Date(iso).getTime() - Date.now()) / 60000);
        if (Math.abs(diffMin) < 60) return rtf.format(diffMin, 'minute');
        const h = Math.round(diffMin / 60);
        if (Math.abs(h) < 24) return rtf.format(h, 'hour');
        return rtf.format(Math.round(h / 24), 'day');
      },
    };
  }, [lang, dir, locale]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider');
  return ctx;
}
