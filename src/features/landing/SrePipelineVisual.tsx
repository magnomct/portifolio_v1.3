import { cn } from '@/lib/utils';

interface SrePipelineVisualProps {
  activeStepId: string;
  onSelectStep: (stepId: string) => void;
  ariaLabel: string;
}

const STAGES = [
  { id: 'ooda', title: 'OODA & GitOps', sub: 'ArgoCD · Guardrails', x: 118, y: 82, tone: 'gold' as const },
  { id: 'rag', title: 'Hybrid RAG', sub: 'MRR 1.0 · <30ms', x: 382, y: 82, tone: 'cyan' as const },
  { id: 'chaos', title: 'Chaos & CB', sub: 'cgroups · 30s CB', x: 118, y: 222, tone: 'cyan' as const },
  { id: 'secops', title: 'Zero-Trust', sub: 'Istio mTLS · KEDA', x: 382, y: 222, tone: 'gold' as const },
];

const PIPELINE_FLOWS = [
  { id: 'f1', d: 'M 192 82 L 308 82', steps: ['ooda', 'rag'], tone: 'cyan' as const },
  { id: 'f2', d: 'M 382 114 L 382 190', steps: ['rag', 'secops'], tone: 'gold' as const },
  { id: 'f3', d: 'M 308 222 L 192 222', steps: ['secops', 'chaos'], tone: 'cyan' as const, reverse: true },
  { id: 'f4', d: 'M 118 190 L 118 114', steps: ['chaos', 'ooda'], tone: 'gold' as const },
  { id: 'f5', d: 'M 176 112 L 324 192', steps: ['ooda', 'secops'], tone: 'gold' as const },
  { id: 'f6', d: 'M 324 112 L 176 192', steps: ['rag', 'chaos'], tone: 'cyan' as const },
];

export function SrePipelineVisual({
  activeStepId,
  onSelectStep,
  ariaLabel,
}: SrePipelineVisualProps) {
  return (
    <div className="relative overflow-hidden border border-line bg-canvas p-4 md:p-6">
      <svg
        viewBox="0 0 500 304"
        role="img"
        aria-label={ariaLabel}
        className="h-auto w-full"
      >
        <defs>
          <radialGradient id="pipeHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#34eac8" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#060e1a" stopOpacity="0" />
          </radialGradient>
          <filter id="pipeGlowCyan" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2.8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="pipeGlowGold" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2.8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <ellipse cx="250" cy="152" rx="220" ry="126" fill="url(#pipeHalo)" />

        {/* Closed-loop animated data-transfer conduits */}
        {PIPELINE_FLOWS.map((flow) => {
          const active = flow.steps.includes(activeStepId);
          const color = flow.tone === 'gold' ? '#f5b942' : '#34eac8';
          const filter = flow.tone === 'gold' ? 'url(#pipeGlowGold)' : 'url(#pipeGlowCyan)';
          return (
            <g key={flow.id}>
              <path
                d={flow.d}
                fill="none"
                stroke={color}
                strokeOpacity={active ? 0.42 : 0.14}
                strokeWidth={active ? 2 : 1.2}
                className="transition-[stroke-opacity,stroke-width] duration-200 ease-out"
              />
              <path
                d={flow.d}
                fill="none"
                stroke={color}
                strokeLinecap="round"
                strokeOpacity={active ? 1 : 0.25}
                strokeWidth={active ? 2.8 : 1.4}
                filter={active ? filter : undefined}
                className={cn(
                  flow.reverse
                    ? 'data-packet-reverse'
                    : active
                      ? 'data-packet-fast'
                      : 'data-packet'
                )}
              />
            </g>
          );
        })}

        {/* Central Redis 7 Pub/Sub SSE & Circuit Breaker Hub */}
        <g transform="translate(250, 152)">
          <polygon
            points="0,-26 48,0 0,26 -48,0"
            fill="#0d2238"
            stroke="#34eac8"
            strokeOpacity="0.7"
            strokeWidth="1.2"
          />
          <text
            x="0"
            y="-2"
            textAnchor="middle"
            fill="#34eac8"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            REDIS 7
          </text>
          <text
            x="0"
            y="10"
            textAnchor="middle"
            fill="#edf2f7"
            fontSize="8.5"
            fontFamily="JetBrains Mono, monospace"
          >
            SSE · CB
          </text>
        </g>

        {/* Interactive Stage Nodes */}
        {STAGES.map((stage) => {
          const isActive = stage.id === activeStepId;
          const color = stage.tone === 'gold' ? '#f5b942' : '#34eac8';
          const filter = stage.tone === 'gold' ? 'url(#pipeGlowGold)' : 'url(#pipeGlowCyan)';

          return (
            <g
              key={stage.id}
              transform={`translate(${stage.x}, ${stage.y})`}
              onClick={() => onSelectStep(stage.id)}
              role="button"
              tabIndex={0}
              aria-pressed={isActive}
              aria-label={`${stage.title}: ${stage.sub}`}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  onSelectStep(stage.id);
                }
              }}
              className="svg-node-focus cursor-pointer"
            >
              <rect
                x="-88"
                y="-30"
                width="176"
                height="60"
                rx="4"
                fill={isActive ? '#122842' : '#0a1728'}
                stroke={color}
                strokeOpacity={isActive ? 1 : 0.35}
                strokeWidth={isActive ? 1.8 : 1}
                filter={isActive ? filter : undefined}
                className="svg-focus-ring"
              />
              <circle cx="-72" cy="-12" r="3.5" fill={color} />
              <text
                x="-60"
                y="-7"
                fill="#edf2f7"
                fontSize="13"
                fontWeight="700"
                fontFamily="Space Grotesk, system-ui, sans-serif"
              >
                {stage.title}
              </text>
              <text
                x="-72"
                y="13"
                fill={isActive ? color : '#9bb0c4'}
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
              >
                {stage.sub}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
