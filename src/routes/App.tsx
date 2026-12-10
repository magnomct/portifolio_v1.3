import { Header } from '@/components/Header';
import { LanguageProvider } from '@/context/LanguageContext';
import { HeroSection } from '@/features/landing/HeroSection';
import { ImpactSection } from '@/features/landing/ImpactSection';
import { CaseStudySection } from '@/features/landing/CaseStudySection';
import { StackWorkbenchSection } from '@/features/landing/StackWorkbenchSection';
import { CredentialsSection } from '@/features/landing/CredentialsSection';
import { ContactSection } from '@/features/landing/ContactSection';

export function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-canvas text-ink">
        <Header />
        <main>
          <HeroSection />
          <ImpactSection />
          <CaseStudySection />
          <StackWorkbenchSection />
          <CredentialsSection />
        </main>
        <ContactSection />
      </div>
    </LanguageProvider>
  );
}
