import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { EN_LOCALE } from './locales/en';
import { LanguageCode, LocaleBundle } from './types';

const STORAGE_KEY = 'shan_interior_lang';

interface LanguageContextValue {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: LocaleBundle;
  isSwitching: boolean;
}

const LanguageContext = createContext<LanguageContextValue>({
  language: 'en',
  setLanguage: () => {},
  t: EN_LOCALE,
  isSwitching: false,
});

const LOCALE_CACHE: Partial<Record<LanguageCode, LocaleBundle>> = {
  en: EN_LOCALE,
};

async function loadLocaleBundle(code: LanguageCode): Promise<LocaleBundle> {
  const cached = LOCALE_CACHE[code];
  if (cached) return cached;

  if (code === 'gu') {
    const mod = await import('./locales/gu');
    LOCALE_CACHE.gu = mod.GU_LOCALE;
    return mod.GU_LOCALE;
  }

  if (code === 'hi') {
    const mod = await import('./locales/hi');
    LOCALE_CACHE.hi = mod.HI_LOCALE;
    return mod.HI_LOCALE;
  }

  return EN_LOCALE;
}

function readStoredLanguage(): LanguageCode {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'gu' || saved === 'hi') {
      return saved;
    }
  } catch {
    // Ignore storage read restrictions
  }
  return 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>(() =>
    readStoredLanguage()
  );
  const [bundle, setBundle] = useState<LocaleBundle>(
    () => LOCALE_CACHE[readStoredLanguage()] || EN_LOCALE
  );
  const [isSwitching, setIsSwitching] = useState(false);

  const applyDocumentAttributes = useCallback(
    (code: LanguageCode, activeBundle: LocaleBundle) => {
      if (typeof document === 'undefined') return;
      document.documentElement.lang = code;
      document.title = activeBundle.meta.title;
      const descMeta = document.querySelector('meta[name="description"]');
      if (descMeta) {
        descMeta.setAttribute('content', activeBundle.meta.description);
      }
    },
    []
  );

  // Sync initial or updated language bundle
  useEffect(() => {
    let cancelled = false;
    const cached = LOCALE_CACHE[language];
    if (cached) {
      setBundle(cached);
      applyDocumentAttributes(language, cached);
      setIsSwitching(false);
      return;
    }

    setIsSwitching(true);
    loadLocaleBundle(language)
      .then((loaded) => {
        if (cancelled) return;
        setBundle(loaded);
        applyDocumentAttributes(language, loaded);
      })
      .finally(() => {
        if (!cancelled) setIsSwitching(false);
      });

    return () => {
      cancelled = true;
    };
  }, [language, applyDocumentAttributes]);

  const setLanguage = useCallback((nextLang: LanguageCode) => {
    setLanguageState(nextLang);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage write restrictions
    }
  }, []);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t: bundle,
      isSwitching,
    }),
    [language, setLanguage, bundle, isSwitching]
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
