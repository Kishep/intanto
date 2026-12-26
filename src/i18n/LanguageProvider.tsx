import { useEffect, useMemo, type ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { LanguageContext, type LanguageContextValue } from './LanguageContext';
import type { Language } from './text';

const isLanguage = (value: unknown): value is Language => value === 'it' || value === 'en';
const browserLanguage = (): Language => (/^en/i.test(navigator.language) ? 'en' : 'it');

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useLocalStorage<Language>(
    'language',
    browserLanguage,
    isLanguage,
  );

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  // useMemo qui serve: senza, ogni render creerebbe un nuovo oggetto e aggiornerebbe tutti i consumatori.
  const value = useMemo<LanguageContextValue>(
    () => ({ language, setLanguage, t: (text) => text[language] }),
    [language, setLanguage],
  );

  return <LanguageContext value={value}>{children}</LanguageContext>;
}
