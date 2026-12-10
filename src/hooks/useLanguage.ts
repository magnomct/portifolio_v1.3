import { useContext } from 'react';
import { LanguageContext } from '@/context/languageContextStore';
import type { LanguageContextValue } from '@/context/languageContextStore';

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
