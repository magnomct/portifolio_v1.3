import { useEffect, useState } from 'react';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useLanguage } from '@/hooks/useLanguage';
import { usePortfolioContent } from '@/hooks/usePortfolioData';
import { cn } from '@/lib/utils';

const SECTION_IDS = ['impacto', 'case-rag', 'stack', 'credenciais', 'contato'];

export function Header() {
  const { lang, setLang } = useLanguage();
  const { nav } = usePortfolioContent();
  const [scrolled, setScrolled] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      style={{ paddingTop: 'env(safe-area-inset-top)' }}
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-200 ease-out',
        scrolled
          ? 'bg-canvas/90 backdrop-blur-md border-b border-line'
          : 'bg-transparent border-b border-transparent'
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
        <a
          href="#top"
          className="inline-flex min-h-[44px] items-center gap-2.5 text-brand-mark text-ink whitespace-nowrap transition-colors duration-200 ease-out hover:text-accent"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0 text-accent"
          >
            <polygon
              points="12,2 21,7 21,17 12,22 3,17 3,7"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <circle cx="12" cy="12" r="3" fill="currentColor" />
          </svg>
          <span>{nav.brand}</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {nav.links.map((item) => {
            const sectionId = item.href.replace('#', '');
            const isCurrent = activeSection === sectionId;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isCurrent ? 'location' : undefined}
                className={cn(
                  'inline-flex min-h-[44px] items-center border-b-2 text-meta font-medium whitespace-nowrap transition-[color,border-color] duration-200 ease-out',
                  isCurrent
                    ? 'border-accent text-ink'
                    : 'border-transparent text-muted hover:text-ink'
                )}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href="#contato"
            aria-current={activeSection === 'contato' ? 'location' : undefined}
            className={cn(
              'inline-flex min-h-[44px] items-center border-b-2 text-meta font-medium whitespace-nowrap transition-[color,border-color] duration-200 ease-out',
              activeSection === 'contato'
                ? 'border-accent text-accent-hover'
                : 'border-transparent text-accent hover:text-accent-hover'
            )}
          >
            {nav.contactLabel}
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contato"
            className="inline-flex min-h-[44px] items-center px-1 text-meta font-medium text-accent whitespace-nowrap transition-colors duration-200 ease-out hover:text-accent-hover md:hidden"
          >
            {nav.contactLabel}
          </a>

          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center border border-line bg-surface/80 p-0.5"
          >
            <button
              type="button"
              onClick={() => setLang('pt-BR')}
              aria-pressed={lang === 'pt-BR'}
              className={cn(
                'inline-flex min-h-[38px] min-w-[40px] items-center justify-center px-2.5 text-meta font-medium transition-[background-color,color] duration-200 ease-out',
                lang === 'pt-BR'
                  ? 'bg-accent text-accent-ink'
                  : 'text-muted hover:text-ink'
              )}
            >
              PT
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={cn(
                'inline-flex min-h-[38px] min-w-[40px] items-center justify-center px-2.5 text-meta font-medium transition-[background-color,color] duration-200 ease-out',
                lang === 'en'
                  ? 'bg-accent text-accent-ink'
                  : 'text-muted hover:text-ink'
              )}
            >
              EN
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
