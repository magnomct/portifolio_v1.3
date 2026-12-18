import { Header } from '@/components/Header';
import { LanguageProvider } from '@/context/LanguageContext';
import { usePortfolioContent } from '@/hooks/usePortfolioData';
import { HeroSection } from '@/features/landing/HeroSection';
import { ImpactSection } from '@/features/landing/ImpactSection';
import { CaseStudySection } from '@/features/landing/CaseStudySection';
import { StackWorkbenchSection } from '@/features/landing/StackWorkbenchSection';
import { CredentialsSection } from '@/features/landing/CredentialsSection';
import { ContactSection } from '@/features/landing/ContactSection';

function PortfolioShell() {
  const { nav } = usePortfolioContent();

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:inline-flex focus:min-h-[44px] focus:items-center focus:bg-accent focus:px-4 focus:py-2 focus:text-body-base focus:font-semibold focus:text-accent-ink"
      >
        {nav.skipToContent}
      </a>
      <Header />
      <main id="main-content">
        <HeroSection />
        <ImpactSection />
        <CaseStudySection />
        <StackWorkbenchSection />
        <CredentialsSection />
      </main>
      <ContactSection />
    </div>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <PortfolioShell />
    </LanguageProvider>
  );
}
