import { cn } from '@/lib/utils';

interface IsometricTopologyProps {
  activeLayerId: string;
  onSelectLayer: (layerId: string) => void;
  ariaLabel: string;
}

interface HotspotNode {
  id: string;
  layerId: string;
  label: string;
  cx: number;
  cy: number;
  tone: 'cyan' | 'gold';
}

// Coordinates precisely aligned to the 4:3 (800x600) Model 1 isometric artwork
const HOTSPOTS: HotspotNode[] = [
  { id: 'aws', layerId: 'multicloud', label: 'AWS Multicloud', cx: 236, cy: 205, tone: 'cyan' },
  { id: 'oci', layerId: 'multicloud', label: 'Oracle Cloud OCI', cx: 405, cy: 122, tone: 'cyan' },
  { id: 'ooda', layerId: 'ai-ops', label: 'OODA AI Agent', cx: 574, cy: 209, tone: 'gold' },
  { id: 'k8s', layerId: 'k8s-iac', label: 'Kubernetes & IaC', cx: 230, cy: 406, tone: 'cyan' },
  { id: 'otel', layerId: 'observability', label: 'OpenTelemetry & Prometheus', cx: 405, cy: 492, tone: 'cyan' },
  { id: 'argocd', layerId: 'k8s-iac', label: 'Argo CD GitOps', cx: 580, cy: 408, tone: 'gold' },
];

interface AnimatedRoute {
  id: string;
  d: string;
  layers: string[];
  tone: 'cyan' | 'gold';
  reverse?: boolean;
}

const ROUTES: AnimatedRoute[] = [
  // AWS <-> OCI
  { id: 'aws-oci', d: 'M 278 188 L 368 142', layers: ['multicloud'], tone: 'cyan' },
  // OCI -> OODA AI Agent
  { id: 'oci-ooda', d: 'M 442 142 L 532 188', layers: ['multicloud', 'ai-ops'], tone: 'gold' },
  // AWS -> Core
  { id: 'aws-core', d: 'M 262 232 L 352 278', layers: ['multicloud', 'k8s-iac'], tone: 'cyan' },
  // OODA AI Agent <-> Core
  { id: 'ooda-core', d: 'M 536 232 L 456 276', layers: ['ai-ops'], tone: 'gold', reverse: true },
  // Outer left AWS -> Kubernetes curved conduit
  { id: 'aws-k8s', d: 'M 204 230 C 164 250 164 256 164 304 L 164 352 C 164 374 176 382 198 394', layers: ['multicloud', 'k8s-iac'], tone: 'cyan' },
  // Kubernetes <-> Core
  { id: 'k8s-core', d: 'M 272 384 L 356 340', layers: ['k8s-iac', 'observability'], tone: 'cyan' },
  // Kubernetes -> OpenTelemetry
  { id: 'k8s-otel', d: 'M 266 434 L 352 478', layers: ['observability', 'k8s-iac'], tone: 'cyan' },
  // Core -> ArgoCD
  { id: 'core-argocd', d: 'M 454 352 L 532 396', layers: ['k8s-iac', 'ai-ops'], tone: 'gold' },
  // ArgoCD -> OpenTelemetry
  { id: 'argocd-otel', d: 'M 546 434 L 460 478', layers: ['observability', 'ai-ops'], tone: 'gold' },
  // Right gold conduit OODA AI Agent -> ArgoCD
  { id: 'ooda-argocd', d: 'M 518 262 L 574 294 C 588 302 588 312 574 322 L 518 354', layers: ['ai-ops', 'k8s-iac'], tone: 'gold' },
];

export function IsometricTopology({
  activeLayerId,
  onSelectLayer,
  ariaLabel,
}: IsometricTopologyProps) {
  return (
    <div className="relative aspect-[4/3] w-full select-none">
      {/* High-detail Model 1 3D Isometric Mesh artwork (70 KB WebP + JPG fallback) */}
      <picture>
        <source srcSet="/images/hero-isometric-mesh.webp" type="image/webp" />
        <img
          src="/images/hero-isometric-mesh.jpg"
          alt={ariaLabel}
          width={1152}
          height={864}
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-contain mix-blend-lighten"
          style={{
            maskImage:
              'radial-gradient(ellipse 74% 72% at 50% 50%, black 56%, transparent 98%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 74% 72% at 50% 50%, black 56%, transparent 98%)',
          }}
        />
      </picture>

      {/* Interactive animated data-transfer overlay aligned to the 3D artwork */}
      <svg
        viewBox="0 0 800 600"
        aria-label={ariaLabel}
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <filter id="beamCyan" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="beamGold" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Animated luminous data packets traveling along the 3D conduits */}
        {ROUTES.map((route) => {
          const active = route.layers.includes(activeLayerId);
          const color = route.tone === 'gold' ? '#f5b942' : '#34eac8';
          const filter = route.tone === 'gold' ? 'url(#beamGold)' : 'url(#beamCyan)';
          return (
            <path
              key={route.id}
              d={route.d}
              fill="none"
              stroke={color}
              strokeLinecap="round"
              strokeWidth={active ? 4.2 : 2.2}
              strokeOpacity={active ? 0.98 : 0.35}
              filter={active ? filter : undefined}
              className={cn(
                route.reverse
                  ? 'data-packet-reverse'
                  : active
                    ? 'data-packet-fast'
                    : 'data-packet'
              )}
            />
          );
        })}

        {/* Clickable isometric node hotspots with subtle active highlight and keyboard focus ring */}
        {HOTSPOTS.map((node) => {
          const isActive = node.layerId === activeLayerId;
          const color = node.tone === 'gold' ? '#f5b942' : '#34eac8';
          const filter = node.tone === 'gold' ? 'url(#beamGold)' : 'url(#beamCyan)';
          return (
            <g
              key={node.id}
              transform={`translate(${node.cx}, ${node.cy})`}
              onClick={() => onSelectLayer(node.layerId)}
              role="button"
              tabIndex={0}
              aria-pressed={isActive}
              aria-label={node.label}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  onSelectLayer(node.layerId);
                }
              }}
              className="svg-node-focus cursor-pointer"
            >
              {/* Generous invisible hit diamond over the 3D tile */}
              <polygon
                points="0,-48 76,0 0,48 -76,0"
                fill="transparent"
              />
              {/* Crisp luminous active & keyboard focus-visible ring */}
              <polygon
                points="0,-42 70,0 0,42 -70,0"
                fill={color}
                fillOpacity={isActive ? 0.08 : 0}
                stroke={color}
                strokeWidth={isActive ? 2 : 0}
                strokeOpacity={isActive ? 0.85 : 0}
                filter={isActive ? filter : undefined}
                className="svg-focus-ring transition-[fill-opacity,stroke-opacity] duration-200 ease-out"
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
