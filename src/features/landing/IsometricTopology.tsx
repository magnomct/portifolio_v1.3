import { cn } from '@/lib/utils';

interface IsometricTopologyProps {
  activeLayerId: string;
  onSelectLayer: (layerId: string) => void;
  ariaLabel: string;
}

interface TopologyNode {
  id: string;
  layerId: string;
  label: string;
  sublabel: string;
  x: number;
  y: number;
  tone: 'cyan' | 'gold';
}

const NODES: TopologyNode[] = [
  { id: 'aws', layerId: 'multicloud', label: 'AWS', sublabel: 'EKS · IAM', x: 118, y: 150, tone: 'cyan' },
  { id: 'oci', layerId: 'multicloud', label: 'OCI', sublabel: 'AI · Compute', x: 318, y: 74, tone: 'cyan' },
  { id: 'ooda', layerId: 'ai-ops', label: 'OODA Agent', sublabel: 'RAG v5.0', x: 492, y: 150, tone: 'gold' },
  { id: 'k8s', layerId: 'k8s-iac', label: 'Kubernetes', sublabel: 'Terraform', x: 118, y: 316, tone: 'cyan' },
  { id: 'otel', layerId: 'observability', label: 'OpenTelemetry', sublabel: 'Prometheus', x: 318, y: 386, tone: 'cyan' },
  { id: 'argocd', layerId: 'k8s-iac', label: 'Argo CD', sublabel: 'GitOps · KEDA', x: 492, y: 316, tone: 'gold' },
];

interface DataLink {
  id: string;
  d: string;
  layers: string[];
  tone: 'cyan' | 'gold';
  reverse?: boolean;
}

const LINKS: DataLink[] = [
  // Radial connections to central Core Mesh (305, 232)
  { id: 'aws-core', d: 'M 152 168 L 266 220', layers: ['multicloud', 'k8s-iac'], tone: 'cyan' },
  { id: 'oci-core', d: 'M 318 106 L 308 196', layers: ['multicloud', 'ai-ops'], tone: 'cyan' },
  { id: 'ooda-core', d: 'M 456 168 L 346 220', layers: ['ai-ops'], tone: 'gold', reverse: true },
  { id: 'k8s-core', d: 'M 152 300 L 266 248', layers: ['k8s-iac', 'observability'], tone: 'cyan' },
  { id: 'otel-core', d: 'M 318 352 L 308 268', layers: ['observability', 'ai-ops'], tone: 'cyan', reverse: true },
  { id: 'argocd-core', d: 'M 456 300 L 346 248', layers: ['k8s-iac', 'ai-ops'], tone: 'gold' },
  // Outer control-plane ring connections (showing multi-stage data transfers)
  { id: 'aws-oci', d: 'M 158 134 L 272 88', layers: ['multicloud'], tone: 'cyan' },
  { id: 'oci-ooda', d: 'M 362 88 L 456 132', layers: ['multicloud', 'ai-ops'], tone: 'gold' },
  { id: 'aws-k8s', d: 'M 118 188 L 118 278', layers: ['multicloud', 'k8s-iac'], tone: 'cyan' },
  { id: 'k8s-otel', d: 'M 158 332 L 270 374', layers: ['observability', 'k8s-iac'], tone: 'cyan' },
  { id: 'otel-argocd', d: 'M 366 374 L 456 332', layers: ['observability', 'ai-ops'], tone: 'gold' },
  { id: 'ooda-argocd', d: 'M 492 188 L 492 278', layers: ['ai-ops', 'k8s-iac'], tone: 'gold' },
];

export function IsometricTopology({
  activeLayerId,
  onSelectLayer,
  ariaLabel,
}: IsometricTopologyProps) {
  return (
    <div className="relative w-full select-none">
      <svg
        viewBox="0 0 610 448"
        role="img"
        aria-label={ariaLabel}
        className="h-auto w-full overflow-visible"
      >
        <defs>
          <radialGradient id="isoHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#34eac8" stopOpacity="0.22" />
            <stop offset="55%" stopColor="#0e2942" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#060e1a" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="coreTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1b435e" />
            <stop offset="100%" stopColor="#0c1e33" />
          </linearGradient>

          <linearGradient id="tileCyan" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#163550" />
            <stop offset="100%" stopColor="#0a192b" />
          </linearGradient>

          <linearGradient id="tileGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#302818" />
            <stop offset="100%" stopColor="#0e1b2c" />
          </linearGradient>

          <filter id="glowCyan" x="-35%" y="-35%" width="170%" height="170%">
            <feGaussianBlur stdDeviation="3.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="glowGold" x="-35%" y="-35%" width="170%" height="170%">
            <feGaussianBlur stdDeviation="3.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Subtle ambient isometric halo & precision blueprint lines */}
        <ellipse cx="306" cy="232" rx="268" ry="188" fill="url(#isoHalo)" />

        <g stroke="rgba(155, 176, 196, 0.08)" strokeWidth="1">
          <path d="M 60 232 L 306 106 L 552 232 L 306 358 Z" fill="none" />
          <path d="M 122 232 L 306 138 L 490 232 L 306 326 Z" fill="none" />
          <path d="M 184 232 L 306 170 L 428 232 L 306 294 Z" fill="none" />
        </g>

        {/* Floating minimal telemetry sparklines (Model 1 atmospheric accent) */}
        <g opacity="0.62">
          <path
            d="M 412 52 L 468 78 L 468 112 L 412 86 Z"
            fill="#0b1829"
            stroke="rgba(52, 234, 200, 0.3)"
            strokeWidth="1"
          />
          <polyline
            points="420,80 432,74 442,84 452,75 462,88"
            fill="none"
            stroke="#34eac8"
            strokeWidth="1.6"
          />
          <path
            d="M 526 218 L 578 242 L 578 278 L 526 254 Z"
            fill="#0b1829"
            stroke="rgba(245, 185, 66, 0.32)"
            strokeWidth="1"
          />
          <polyline
            points="534,248 544,242 554,254 564,244 572,256"
            fill="none"
            stroke="#f5b942"
            strokeWidth="1.6"
          />
        </g>

        {/* Interactive Data-Transfer Conduits & Animated Flowing Packets */}
        <g>
          {LINKS.map((link) => {
            const active = link.layers.includes(activeLayerId);
            const strokeColor = link.tone === 'gold' ? '#f5b942' : '#34eac8';
            const glowFilter = link.tone === 'gold' ? 'url(#glowGold)' : 'url(#glowCyan)';
            return (
              <g key={link.id}>
                <path
                  d={link.d}
                  fill="none"
                  stroke={strokeColor}
                  strokeOpacity={active ? 0.38 : 0.12}
                  strokeWidth={active ? 2 : 1.2}
                  className="transition-[stroke-opacity,stroke-width] duration-200 ease-out"
                />
                <path
                  d={link.d}
                  fill="none"
                  stroke={strokeColor}
                  strokeLinecap="round"
                  strokeOpacity={active ? 1 : 0.25}
                  strokeWidth={active ? 2.8 : 1.4}
                  filter={active ? glowFilter : undefined}
                  className={cn(
                    link.reverse
                      ? 'data-packet-reverse'
                      : active
                        ? 'data-packet-fast'
                        : 'data-packet'
                  )}
                />
              </g>
            );
          })}
        </g>

        {/* Central Isometric Core Mesh Platform */}
        <g transform="translate(306, 232)">
          {/* Base shadow */}
          <polygon
            points="0,-54 96,-4 0,46 -96,-4"
            fill="rgba(52, 234, 200, 0.08)"
            transform="translate(0, 12)"
          />
          {/* Platform sides */}
          <polygon points="-86,0 0,44 0,56 -86,12" fill="#091627" stroke="rgba(52, 234, 200, 0.35)" strokeWidth="1" />
          <polygon points="86,0 0,44 0,56 86,12" fill="#0e2238" stroke="rgba(52, 234, 200, 0.35)" strokeWidth="1" />
          {/* Platform top */}
          <polygon points="0,-44 86,0 0,44 -86,0" fill="url(#coreTop)" stroke="#34eac8" strokeOpacity="0.65" strokeWidth="1.2" />

          {/* Sub-mesh grid lines on top */}
          <g stroke="#34eac8" strokeOpacity="0.32" strokeWidth="1">
            <line x1="-43" y1="-22" x2="43" y2="22" />
            <line x1="43" y1="-22" x2="-43" y2="22" />
          </g>

          {/* 4 corner micro-cubes */}
          {[
            [0, -24],
            [-40, -2],
            [40, -2],
            [0, 18],
          ].map(([cx, cy], idx) => (
            <g key={idx} transform={`translate(${cx}, ${cy})`}>
              <polygon points="0,-9 14,-2 0,5 -14,-2" fill="#183c59" stroke="#34eac8" strokeOpacity="0.55" strokeWidth="0.8" />
              <polygon points="-14,-2 0,5 0,13 -14,6" fill="#0b1d30" />
              <polygon points="14,-2 0,5 0,13 14,6" fill="#122c46" />
            </g>
          ))}

          {/* Glowing central core block */}
          <g transform="translate(0, -4)" className="core-glow-pulse">
            <polygon points="0,-13 20,-3 0,7 -20,-3" fill="#34eac8" filter="url(#glowCyan)" />
            <polygon points="-20,-3 0,7 0,17 -20,7" fill="#167c70" />
            <polygon points="20,-3 0,7 0,17 20,7" fill="#22b29f" />
          </g>

          {/* STRICT mTLS Shield badge floating above right quadrant */}
          <g transform="translate(56, -54)">
            <path
              d="M 0,-18 L 16,-11 L 16,4 C 16,13 8,19 0,22 C -8,19 -16,13 -16,4 L -16,-11 Z"
              fill="#0b1e33"
              stroke="#34eac8"
              strokeWidth="1.3"
              filter="url(#glowCyan)"
            />
            <text
              x="0"
              y="-1"
              textAnchor="middle"
              fill="#34eac8"
              fontSize="7.5"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
            >
              mTLS
            </text>
            <text
              x="0"
              y="9"
              textAnchor="middle"
              fill="#edf2f7"
              fontSize="6.5"
              fontFamily="JetBrains Mono, monospace"
            >
              STRICT
            </text>
          </g>
        </g>

        {/* Interactive Floating Isometric Service Tiles */}
        {NODES.map((node) => {
          const isActive = node.layerId === activeLayerId;
          const strokeColor = node.tone === 'gold' ? '#f5b942' : '#34eac8';
          const fillTop = node.tone === 'gold' ? 'url(#tileGold)' : 'url(#tileCyan)';
          const filterRef = node.tone === 'gold' ? 'url(#glowGold)' : 'url(#glowCyan)';

          return (
            <g
              key={node.id}
              transform={`translate(${node.x}, ${node.y - (isActive ? 5 : 0)})`}
              onClick={() => onSelectLayer(node.layerId)}
              role="button"
              tabIndex={0}
              aria-label={`${node.label} ${node.sublabel}`}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  onSelectLayer(node.layerId);
                }
              }}
              className="cursor-pointer outline-none transition-transform duration-200 ease-out"
            >
              {/* Soft glow base when active */}
              {isActive && (
                <polygon
                  points="0,-32 62,0 0,32 -62,0"
                  fill={strokeColor}
                  fillOpacity="0.12"
                  transform="translate(0, 12)"
                  filter={filterRef}
                />
              )}

              {/* Isometric slab thickness */}
              <polygon
                points="-54,0 0,28 0,37 -54,9"
                fill="#071322"
                stroke={strokeColor}
                strokeOpacity={isActive ? 0.85 : 0.3}
                strokeWidth="1"
              />
              <polygon
                points="54,0 0,28 0,37 54,9"
                fill="#0d2035"
                stroke={strokeColor}
                strokeOpacity={isActive ? 0.85 : 0.3}
                strokeWidth="1"
              />

              {/* Isometric top glass surface */}
              <polygon
                points="0,-28 54,0 0,28 -54,0"
                fill={fillTop}
                stroke={strokeColor}
                strokeOpacity={isActive ? 1 : 0.45}
                strokeWidth={isActive ? 1.8 : 1.1}
                filter={isActive ? filterRef : undefined}
              />

              {/* Status node indicator dot */}
              <circle
                cx="0"
                cy="-14"
                r={isActive ? 3.8 : 2.8}
                fill={strokeColor}
                filter={isActive ? filterRef : undefined}
              />

              {/* Service title */}
              <text
                x="0"
                y="2"
                textAnchor="middle"
                fill="#edf2f7"
                fontSize="12"
                fontWeight="700"
                fontFamily="Space Grotesk, system-ui, sans-serif"
              >
                {node.label}
              </text>

              {/* Service subtitle */}
              <text
                x="0"
                y="15"
                textAnchor="middle"
                fill={isActive ? strokeColor : '#9bb0c4'}
                fontSize="9.5"
                fontFamily="JetBrains Mono, monospace"
              >
                {node.sublabel}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
