import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { usePortfolioContent } from '@/hooks/usePortfolioData';
import { IsometricTopology } from '@/features/landing/IsometricTopology';
import { handleTablistKeyDown } from '@/lib/tablist';
import { cn } from '@/lib/utils';

export function HeroSection() {
  const { hero } = usePortfolioContent();
  const [activeLayerId, setActiveLayerId] = useState(hero.layers[0].id);

  const activeLayer =
    hero.layers.find((layer) => layer.id === activeLayerId) ?? hero.layers[0];
  const layerIds = hero.layers.map((layer) => layer.id);

  return (
    <section
      id="top"
      className="hero-mesh-bg relative isolate flex min-h-[100dvh] flex-col justify-between overflow-hidden bg-canvas pt-20 pb-8 md:pt-24 md:pb-10"
    >
      {/* Subtle architectural isometric grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-35"
        style={{
          backgroundImage:
            'linear-gradient(rgba(155,176,196,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(155,176,196,0.06) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse 80% 70% at 65% 42%, black 20%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 70% at 65% 42%, black 20%, transparent 100%)',
        }}
      />

      {/* Main Hero Stage: Editorial Left + Live Interactive Isometric Control Plane */}
      <div className="mx-auto flex w-full max-w-6xl flex-1 items-center px-5 py-2 md:px-8 md:py-6">
        <div className="grid w-full items-center gap-6 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-8">
          <div>
            <h1 className="hero-enter max-w-[14ch] text-hero-display text-ink">
              {hero.headline}
            </h1>

            <div
              aria-hidden="true"
              className="hero-enter-delay-1 mt-4 h-[3px] w-28 bg-accent"
            />

            <p className="hero-enter-delay-1 mt-5 max-w-[50ch] text-body-base text-muted">
              {hero.intro}
            </p>

            <div className="hero-enter-delay-2 mt-6">
              <a
                href={hero.primaryCtaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-glow inline-flex min-h-[48px] items-center gap-2.5 bg-accent px-6 py-3 text-body-base font-semibold text-accent-ink transition-[background-color,box-shadow,transform] duration-200 ease-out hover:bg-accent-hover active:translate-y-px"
              >
                <span>{hero.primaryCta}</span>
                <ArrowUpRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="hero-enter-delay-2 mx-auto w-full max-w-[360px] sm:max-w-[480px] lg:max-w-none">
            <IsometricTopology
              activeLayerId={activeLayer.id}
              onSelectLayer={setActiveLayerId}
              ariaLabel={hero.stageLabel}
            />
          </div>
        </div>
      </div>

      {/* Docked Interactive SRE & Cloud Architecture Stage Switcher */}
      <div className="hero-enter-delay-3 mx-auto mt-4 w-full max-w-6xl px-5 md:px-8">
        <div className="border-y border-line bg-surface/90 backdrop-blur-md">
          <div
            role="tablist"
            aria-label={hero.stageLabel}
            className="grid grid-cols-2 border-b border-line sm:grid-cols-4"
          >
            {hero.layers.map((layer) => {
              const selected = layer.id === activeLayer.id;
              return (
                <button
                  key={layer.id}
                  type="button"
                  role="tab"
                  id={`hero-tab-${layer.id}`}
                  tabIndex={selected ? 0 : -1}
                  aria-selected={selected}
                  aria-controls={`hero-panel-${layer.id}`}
                  onClick={() => setActiveLayerId(layer.id)}
                  onKeyDown={(event) =>
                    handleTablistKeyDown(
                      event,
                      layerIds,
                      layer.id,
                      setActiveLayerId,
                      'hero-tab-'
                    )
                  }
                  className={cn(
                    'min-h-[44px] border-r border-b border-line px-3.5 py-2.5 text-left text-meta font-medium transition-[background-color,color,border-color] duration-200 ease-out last:border-r-0 sm:border-b-0 sm:px-5 sm:py-3',
                    selected
                      ? 'bg-elevated text-accent shadow-[inset_0_-2px_0_0_rgb(var(--accent))]'
                      : 'text-muted hover:bg-elevated/50 hover:text-ink'
                  )}
                >
                  {layer.label}
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id={`hero-panel-${activeLayer.id}`}
            aria-labelledby={`hero-tab-${activeLayer.id}`}
            className="grid gap-3 px-4 py-4 sm:px-5 sm:py-4 md:grid-cols-[1.35fr_1fr] md:items-center md:gap-8"
          >
            <div>
              <p className="font-mono text-meta font-medium text-accent">
                {activeLayer.tools}
              </p>
              <p className="mt-1 text-body-base text-ink">
                {activeLayer.outcome}
              </p>
            </div>
            <div className="border-t border-line pt-2.5 md:border-t-0 md:border-l md:pt-0 md:pl-6">
              <p className="font-mono text-meta tabular-nums text-muted">
                {activeLayer.metrics}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
