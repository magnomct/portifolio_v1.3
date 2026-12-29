import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Clock } from 'lucide-react';
import { usePortfolioContent } from '@/hooks/usePortfolioData';
import { handleTablistKeyDown } from '@/lib/tablist';
import { cn } from '@/lib/utils';

export function CredentialsSection() {
  const { credentials } = usePortfolioContent();
  const [selectedYear, setSelectedYear] = useState(
    credentials.milestones[credentials.milestones.length - 1].year
  );

  const activeMilestone =
    credentials.milestones.find((item) => item.year === selectedYear) ??
    credentials.milestones[credentials.milestones.length - 1];
  const milestoneYears = credentials.milestones.map((item) => item.year);

  return (
    <section
      id="credenciais"
      className="scroll-mt-20 border-t border-line bg-surface py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-[65ch]">
          <h2 className="text-section-heading text-ink">
            {credentials.heading}
          </h2>
          <p className="mt-4 text-body-base text-muted">
            {credentials.description}
          </p>
        </div>

        {/* Semantic certifications ledger */}
        <div className="mt-10 border-y border-line">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-line text-meta font-medium text-muted">
                <th scope="col" className="py-3.5 pr-4 font-medium">
                  {credentials.tableHeaders.credential}
                </th>
                <th
                  scope="col"
                  className="hidden py-3.5 pr-4 font-medium md:table-cell"
                >
                  {credentials.tableHeaders.issuer}
                </th>
                <th scope="col" className="py-3.5 text-right font-medium">
                  {credentials.tableHeaders.status}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {credentials.certifications.map((cert) => (
                <tr key={cert.title} className="align-top">
                  <td className="py-4 pr-4">
                    <div className="text-body-base font-semibold text-ink">
                      {cert.title}
                    </div>
                    <div className="mt-1 text-meta text-muted md:hidden">
                      {cert.issuer}
                    </div>
                    <div className="mt-1 text-meta text-muted">
                      {cert.details}
                    </div>
                  </td>
                  <td className="hidden py-4 pr-4 font-mono text-meta tabular-nums text-muted md:table-cell">
                    {cert.issuer}
                  </td>
                  <td className="py-4 text-right whitespace-nowrap">
                    <span
                      className={cn(
                        'inline-flex items-center gap-1.5 font-mono text-meta font-medium',
                        cert.status === 'issued'
                          ? 'text-accent'
                          : 'text-status-amber'
                      )}
                    >
                      {cert.status === 'issued' ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                      )}
                      <span>{credentials.statusLabels[cert.status]}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Interactive Career Progression + Academic Background */}
        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-14">
          <div>
            <h3 className="text-body-base font-semibold text-ink">
              {credentials.trajectoryHeading}
            </h3>

            <div
              role="tablist"
              aria-label={credentials.trajectoryHeading}
              className="mt-5 grid grid-cols-7 items-end gap-2 border-b border-line pt-4 pb-3 sm:gap-3"
            >
              {credentials.milestones.map((milestone) => {
                const selected = milestone.year === activeMilestone.year;
                return (
                  <button
                    key={milestone.year}
                    type="button"
                    role="tab"
                    id={`year-tab-${milestone.year}`}
                    tabIndex={selected ? 0 : -1}
                    aria-selected={selected}
                    aria-controls={`year-panel-${milestone.year}`}
                    aria-label={`${milestone.year}: ${milestone.title}`}
                    onClick={() => setSelectedYear(milestone.year)}
                    onKeyDown={(event) =>
                      handleTablistKeyDown(
                        event,
                        milestoneYears,
                        milestone.year,
                        setSelectedYear,
                        'year-tab-'
                      )
                    }
                    className="group flex min-h-[44px] flex-col items-center gap-2.5 focus-visible:outline-accent"
                  >
                    <div className="flex h-28 w-full items-end">
                      <span
                        style={{ height: `${milestone.intensity}%` }}
                        className={cn(
                          'block w-full transition-[background-color,opacity] duration-200 ease-out',
                          selected
                            ? 'bg-accent'
                            : milestone.highlight
                              ? 'bg-accent/55 group-hover:bg-accent/80'
                              : 'bg-elevated group-hover:bg-line-strong'
                        )}
                      />
                    </div>
                    <span
                      className={cn(
                        'font-mono text-meta tabular-nums transition-colors duration-200 ease-out',
                        selected ? 'font-semibold text-accent' : 'text-muted group-hover:text-ink'
                      )}
                    >
                      {milestone.year}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              id={`year-panel-${activeMilestone.year}`}
              aria-labelledby={`year-tab-${activeMilestone.year}`}
              className="mt-4 min-h-[104px]"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-meta font-semibold tabular-nums text-accent">
                  {activeMilestone.year}
                </span>
                <span className="text-body-base font-semibold text-ink">
                  {activeMilestone.title}
                </span>
              </div>
              <p className="mt-2 max-w-[60ch] text-body-base text-muted">
                {activeMilestone.description}
              </p>
            </div>
          </div>

          <div className="border-t border-line pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
            <h3 className="text-body-base font-semibold text-ink">
              {credentials.educationHeading}
            </h3>

            <div className="mt-4 divide-y divide-line border-y border-line">
              {credentials.education.map((edu) => (
                <div key={edu.degree} className="py-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-body-base font-semibold text-ink">
                      {edu.degree}
                    </span>
                    <span className="font-mono text-meta tabular-nums text-accent">
                      {edu.year}
                    </span>
                  </div>
                  <p className="mt-1 text-meta text-muted">{edu.institution}</p>
                </div>
              ))}
            </div>

            <p className="mt-4 font-mono text-meta tabular-nums text-muted">
              {credentials.trainingNote}
            </p>
          </div>
        </div>

        {/* Public technical proof */}
        <div className="mt-12 border-t border-line pt-10">
          <h3 className="text-body-base font-semibold text-ink">
            {credentials.publicWorkHeading}
          </h3>
          <div className="mt-5 grid gap-6 md:grid-cols-3 md:gap-8">
            {credentials.publicWork.map((work) => (
              <a
                key={work.platform}
                href={work.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block border-t border-line pt-4 transition-[border-color] duration-200 ease-out hover:border-accent"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-body-base font-semibold text-ink transition-colors duration-200 ease-out group-hover:text-accent">
                    {work.platform}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-meta text-accent [overflow-wrap:anywhere]">
                    {work.handle}
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-2 max-w-[58ch] text-body-base text-muted">
                  {work.description}
                </p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
