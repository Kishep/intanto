import { createContext, useContext } from 'react';
import type { Language, Text } from './text';

export interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  /** Sceglie il testo nella lingua attiva. */
  t: (text: Text) => string;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);

export function useLanguage(): LanguageContextValue {
  const value = useContext(LanguageContext);
  if (!value) throw new Error('useLanguage va usato dentro <LanguageProvider>');
  return value;
}
