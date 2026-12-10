import { useLanguage } from '@/hooks/useLanguage';
import { portfolioPt } from '@/data/portfolio';
import { portfolioEn } from '@/data/portfolio.en';
import type { PortfolioContent } from '@/types';

export function usePortfolioContent(): PortfolioContent {
  const { lang } = useLanguage();
  return lang === 'en' ? portfolioEn : portfolioPt;
}
