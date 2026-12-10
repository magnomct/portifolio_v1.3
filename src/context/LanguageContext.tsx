import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { Lang } from '@/types';
import { LanguageContext } from '@/context/languageContextStore';

function getInitialLang(): Lang {
  if (typeof window === 'undefined') return 'pt-BR';
  return window.location.pathname.startsWith('/en') ? 'en' : 'pt-BR';
}

interface LanguageProviderProps {
  children: ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [lang, setLangState] = useState<Lang>(getInitialLang);

  const setLang = (next: Lang) => {
    setLangState(next);
    if (typeof window !== 'undefined') {
      const targetPath = next === 'en' ? '/en' : '/';
      if (window.location.pathname !== targetPath) {
        window.history.replaceState({}, '', `${targetPath}${window.location.hash}`);
      }
      document.documentElement.lang = next;
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}
