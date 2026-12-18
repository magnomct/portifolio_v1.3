import { ArrowUpRight } from 'lucide-react';
import { usePortfolioContent } from '@/hooks/usePortfolioData';

export function ContactSection() {
  const { contact } = usePortfolioContent();

  return (
    <footer id="contato" className="scroll-mt-20 border-t border-line bg-canvas pt-16 pb-12 md:pt-24 md:pb-16">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end lg:gap-14">
          <div>
            <h2 className="max-w-[20ch] text-section-heading text-ink">
              {contact.heading}
            </h2>
            <p className="mt-4 max-w-[58ch] text-body-base text-muted">
              {contact.description}
            </p>
            <p className="mt-3 max-w-[58ch] text-body-base text-muted">
              {contact.availability}
            </p>
            <p className="mt-4 font-mono text-meta text-accent">
              {contact.rolesLine}
            </p>

            <div className="mt-7">
              <a
                href={contact.primaryCtaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-glow inline-flex min-h-[48px] items-center gap-2.5 bg-accent px-6 py-3 text-body-base font-semibold text-accent-ink transition-[background-color,box-shadow,transform] duration-200 ease-out hover:bg-accent-hover active:translate-y-px"
              >
                <span>{contact.primaryCta}</span>
                <ArrowUpRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="divide-y divide-line border-y border-line">
            {contact.channels.map((channel) => (
              <div
                key={channel.label}
                className="flex min-h-[52px] flex-wrap items-center justify-between gap-2 py-3"
              >
                <span className="text-meta font-medium text-muted">
                  {channel.label}
                </span>
                {channel.href ? (
                  <a
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-meta text-ink [overflow-wrap:anywhere] transition-colors duration-200 ease-out hover:text-accent"
                  >
                    <span>{channel.value}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="font-mono text-meta text-ink">
                    {channel.value}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 border-t border-line pt-6 text-meta text-muted">
          {contact.footerNote}
        </div>
      </div>
    </footer>
  );
}
