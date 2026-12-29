import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { usePortfolioContent } from '@/hooks/usePortfolioData';
import { SrePipelineVisual } from '@/features/landing/SrePipelineVisual';
import { handleTablistKeyDown } from '@/lib/tablist';
import { cn } from '@/lib/utils';

export function CaseStudySection() {
  const { caseStudy } = usePortfolioContent();
  const [activeStepId, setActiveStepId] = useState(caseStudy.steps[0].id);

  const activeStep =
    caseStudy.steps.find((step) => step.id === activeStepId) ?? caseStudy.steps[0];
  const stepIds = caseStudy.steps.map((step) => step.id);

  return (
    <section
      id="case-rag"
      className="scroll-mt-20 border-t border-line bg-surface py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[62ch]">
            <h2 className="text-section-heading text-ink">{caseStudy.heading}</h2>
            <p className="mt-4 text-body-base text-muted">
              {caseStudy.description}
            </p>
            <p className="mt-3 font-mono text-meta tabular-nums text-accent [overflow-wrap:anywhere]">
              {caseStudy.repoMeta}
            </p>
            <p className="mt-1.5">
              <a
                href={caseStudy.dockerHubHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-meta text-muted [overflow-wrap:anywhere] transition-colors duration-200 ease-out hover:text-accent"
              >
                <span>{caseStudy.dockerHubLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
              </a>
            </p>
          </div>

          <div className="shrink-0">
            <a
              href={caseStudy.repoHref}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-glow inline-flex min-h-[48px] items-center gap-2.5 bg-accent px-6 py-3 text-body-base font-semibold text-accent-ink transition-[background-color,box-shadow,transform] duration-200 ease-out hover:bg-accent-hover active:translate-y-px"
            >
              <span>{caseStudy.repoCtaLabel}</span>
              <ArrowUpRight className="h-5 w-5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start">
          {/* Interactive animated closed-loop data-transfer diagram */}
          <SrePipelineVisual
            activeStepId={activeStep.id}
            onSelectStep={setActiveStepId}
            ariaLabel={caseStudy.imageAlt}
          />

          {/* Interactive 4-stage RAG pipeline inspector */}
          <div className="border-y border-line bg-canvas/60">
            <div
              role="tablist"
              aria-label={caseStudy.heading}
              className="grid grid-cols-2 border-b border-line sm:grid-cols-4"
            >
              {caseStudy.steps.map((step) => {
                const selected = step.id === activeStep.id;
                return (
                  <button
                    key={step.id}
                    type="button"
                    role="tab"
                    id={`rag-tab-${step.id}`}
                    tabIndex={selected ? 0 : -1}
                    aria-selected={selected}
                    aria-controls={`rag-panel-${step.id}`}
                    onClick={() => setActiveStepId(step.id)}
                    onKeyDown={(event) =>
                      handleTablistKeyDown(
                        event,
                        stepIds,
                        step.id,
                        setActiveStepId,
                        'rag-tab-'
                      )
                    }
                    className={cn(
                      'min-h-[44px] border-r border-b border-line px-3 py-2.5 text-left text-meta font-medium transition-[background-color,color] duration-200 ease-out last:border-r-0 sm:border-b-0',
                      selected
                        ? 'bg-elevated text-accent shadow-[inset_0_-2px_0_0_rgb(var(--accent))]'
                        : 'text-muted hover:bg-elevated/40 hover:text-ink'
                    )}
                  >
                    {step.label}
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              id={`rag-panel-${activeStep.id}`}
              aria-labelledby={`rag-tab-${activeStep.id}`}
              className="p-5 md:p-6"
            >
              <p className="font-mono text-meta text-accent">
                {activeStep.component}
              </p>
              <h3 className="mt-2 text-body-base font-semibold text-ink">
                {activeStep.title}
              </h3>
              <p className="mt-2 text-body-base text-muted">
                {activeStep.description}
              </p>
            </div>
          </div>
        </div>

        {/* Clean hairline-divided breakdown at consistent body scale */}
        <div className="mt-10 grid gap-8 border-t border-line pt-8 md:grid-cols-2 md:gap-12">
          <div>
            <h3 className="text-body-base font-semibold text-ink">
              {caseStudy.stackHeading}
            </h3>
            <ul className="mt-3 space-y-2.5 text-body-base text-muted">
              {caseStudy.stackItems.map((item) => (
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

          <div className="border-t border-line pt-8 md:border-t-0 md:border-l md:pt-0 md:pl-12">
            <h3 className="text-body-base font-semibold text-ink">
              {caseStudy.outcomesHeading}
            </h3>
            <ul className="mt-3 space-y-2.5 text-body-base text-muted">
              {caseStudy.outcomesItems.map((item) => (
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
        </div>
      </div>
    </section>
  );
}
