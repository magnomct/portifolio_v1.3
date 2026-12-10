import { createContext } from 'react';
import type { Lang } from '@/types';

export interface LanguageContextValue {
  lang: Lang;
  setLang: (next: Lang) => void;
}

export const LanguageContext = createContext<LanguageContextValue>({
  lang: 'pt-BR',
  setLang: () => {},
});
