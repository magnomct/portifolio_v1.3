import { useState } from 'react';
import { usePortfolioContent } from '@/hooks/usePortfolioData';
import { handleTablistKeyDown } from '@/lib/tablist';
import { cn } from '@/lib/utils';

type StackTabId = 'cloud' | 'devops' | 'devsecops' | 'ai';
const STACK_TAB_IDS: readonly StackTabId[] = ['cloud', 'devops', 'devsecops', 'ai'];

export function StackWorkbenchSection() {
  const { stack } = usePortfolioContent();
  const [activeTab, setActiveTab] = useState<StackTabId>('cloud');

  const tabs: { id: StackTabId; label: string }[] = [
    { id: 'cloud', label: stack.tabs.cloud },
    { id: 'devops', label: stack.tabs.devops },
    { id: 'devsecops', label: stack.tabs.devsecops },
    { id: 'ai', label: stack.tabs.ai },
  ];

  return (
    <section id="stack" className="scroll-mt-20 border-t border-line bg-canvas py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-[56ch]">
            <h2 className="text-section-heading text-ink">{stack.heading}</h2>
            <p className="mt-4 text-body-base text-muted">{stack.description}</p>
          </div>

          <div
            role="tablist"
            aria-label={stack.heading}
            className="grid w-full grid-cols-2 border border-line bg-surface sm:grid-cols-4 xl:inline-flex xl:w-auto xl:shrink-0"
          >
            {tabs.map((tab, index) => {
              const selected = activeTab === tab.id;
              const isTopRowMobile = index < 2;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`stack-tab-${tab.id}`}
                  tabIndex={selected ? 0 : -1}
                  aria-selected={selected}
                  aria-controls={`stack-panel-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(event) =>
                    handleTablistKeyDown(
                      event,
                      STACK_TAB_IDS,
                      tab.id,
                      setActiveTab,
                      'stack-tab-'
                    )
                  }
                  className={cn(
                    'min-h-[44px] border-r border-line px-3 py-2.5 text-center text-meta font-medium transition-[background-color,color] duration-200 ease-out last:border-r-0 sm:border-b-0 xl:shrink-0 xl:px-4 xl:whitespace-nowrap',
                    isTopRowMobile && 'border-b',
                    index % 2 === 1 && 'border-r-0 sm:border-r',
                    selected
                      ? 'bg-accent text-accent-ink'
                      : 'text-muted hover:bg-elevated hover:text-ink'
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          role="tabpanel"
          id={`stack-panel-${activeTab}`}
          aria-labelledby={`stack-tab-${activeTab}`}
          className="mt-10 border-t border-line"
        >
          {activeTab === 'cloud' && (
            <div className="grid divide-y divide-line md:grid-cols-2 md:divide-y-0">
              {stack.cloudPlatforms.map((platform, index) => (
                <article
                  key={platform.name}
                  className={cn(
                    'py-6 md:py-8',
                    index % 2 === 0 ? 'md:pr-10' : 'md:border-l md:border-line md:pl-10',
                    index >= 2 && 'md:border-t md:border-line'
                  )}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-body-base font-semibold text-ink">
                      {platform.name}
                    </h3>
                    <span className="font-mono text-meta text-accent">
                      {platform.scope}
                    </span>
                  </div>
                  <p className="mt-2.5 max-w-[58ch] text-body-base text-muted">
                    {platform.description}
                  </p>
                  {platform.highlight && (
                    <p className="mt-2 font-mono text-meta text-ink">
                      {platform.highlight}
                    </p>
                  )}
                </article>
              ))}
            </div>
          )}

          {activeTab === 'devops' && (
            <div className="grid divide-y divide-line md:grid-cols-2 md:divide-y-0">
              {stack.devopsStack.map((category, index) => (
                <article
                  key={category.title}
                  className={cn(
                    'py-6 md:py-8',
                    index % 2 === 0 ? 'md:pr-10' : 'md:border-l md:border-line md:pl-10',
                    index >= 2 && 'md:border-t md:border-line'
                  )}
                >
                  <h3 className="text-body-base font-semibold text-ink">
                    {category.title}
                  </h3>
                  <p className="mt-2 font-mono text-meta text-accent">
                    {category.tools.join(' · ')}
                  </p>
                  <p className="mt-2.5 max-w-[58ch] text-body-base text-muted">
                    {category.summary}
                  </p>
                </article>
              ))}
            </div>
          )}

          {activeTab === 'devsecops' && (
            <div className="grid divide-y divide-line md:grid-cols-2 md:divide-y-0">
              {stack.devsecopsStack.map((item, index) => (
                <article
                  key={item.title}
                  className={cn(
                    'py-6 md:py-8',
                    index % 2 === 0 ? 'md:pr-10' : 'md:border-l md:border-line md:pl-10',
                    index >= 2 && 'md:border-t md:border-line'
                  )}
                >
                  <h3 className="text-body-base font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-mono text-meta tabular-nums text-accent">
                    {item.stack}
                  </p>
                  <p className="mt-2.5 max-w-[58ch] text-body-base text-muted">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          )}

          {activeTab === 'ai' && (
            <div className="grid divide-y divide-line md:grid-cols-2 md:divide-y-0">
              {stack.aiCapabilities.map((item, index) => (
                <article
                  key={item.title}
                  className={cn(
                    'py-6 md:py-8',
                    index % 2 === 0 ? 'md:pr-10' : 'md:border-l md:border-line md:pl-10',
                    index >= 2 && 'md:border-t md:border-line'
                  )}
                >
                  <h3 className="text-body-base font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-mono text-meta tabular-nums text-accent">
                    {item.stack}
                  </p>
                  <p className="mt-2.5 max-w-[58ch] text-body-base text-muted">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
