import { usePortfolioContent } from '@/hooks/usePortfolioData';

export function ImpactSection() {
  const { impact } = usePortfolioContent();

  return (
    <section id="impacto" className="scroll-mt-20 border-t border-line bg-canvas py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-16 md:px-8">
        <div className="md:sticky md:top-24 md:self-start">
          <h2 className="text-section-heading text-ink">{impact.heading}</h2>
          <p className="mt-4 max-w-[60ch] text-body-base text-muted">
            {impact.summary}
          </p>

          <ul className="mt-6 space-y-3 border-t border-line pt-6 text-body-base text-ink">
            {impact.highlights.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-accent"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="divide-y divide-line border-y border-line">
          {impact.items.map((item) => (
            <article key={item.id} className="py-6 first:pt-6 last:pb-6 md:py-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-body-base font-semibold text-ink">
                  {item.challenge}
                </h3>
                <span className="font-mono text-meta text-accent">
                  {item.approach}
                </span>
              </div>
              <p className="mt-2.5 max-w-[62ch] text-body-base text-muted">
                {item.solution}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
