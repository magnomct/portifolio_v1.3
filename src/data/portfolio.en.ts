import type { PortfolioContent } from '@/types';

export const portfolioEn: PortfolioContent = {
  nav: {
    brand: 'Carlos Magno',
    skipToContent: 'Skip to main content',
    links: [
      { href: '#impacto', label: 'Impact' },
      { href: '#case-rag', label: 'SRE Agent' },
      { href: '#stack', label: 'Stack' },
      { href: '#credenciais', label: 'Credentials' },
    ],
    contactLabel: 'Contact',
  },
  hero: {
    headline: 'Cloud and SRE for systems that never stop.',
    intro:
      'Carlos Magno Cordeiro. 12+ years running mission-critical infrastructure across AWS, OCI, Azure, Kubernetes, Terraform, and production AI agents.',
    primaryCta: 'Connect on LinkedIn',
    primaryCtaHref: 'https://www.linkedin.com/in/carlosmagnogcs',
    stageLabel: 'Production engineering layers',
    layers: [
      {
        id: 'multicloud',
        label: 'Multicloud',
        tools: 'AWS · Oracle Cloud (OCI) · Azure · Huawei Cloud · GCP',
        outcome:
          'Standardized architecture across 5 cloud providers, matching each workload to the right platform and cost profile.',
        metrics: '5 providers in practice · AWS + 2x OCI Certified 2026',
      },
      {
        id: 'k8s-iac',
        label: 'Kubernetes & IaC',
        tools: 'Terraform · Helm · Kubernetes · EKS · KEDA · Argo CD',
        outcome:
          'Versioned infrastructure without configuration drift, declarative GitOps delivery, and SLI-driven autoscaling.',
        metrics: 'Zero manual deploys · Istio STRICT mTLS & PSS Restricted',
      },
      {
        id: 'observability',
        label: 'Observability',
        tools: 'OpenTelemetry · Jaeger · Prometheus · Grafana · Alertmanager',
        outcome:
          'Actionable metrics, structured logs, and distributed traces wired into closed-loop alerts before user impact.',
        metrics: '12+ years supporting telecom and critical IT operations',
      },
      {
        id: 'ai-ops',
        label: 'AI Ops',
        tools: 'sre_rag_agent v5.0.1 · OODA Agent · pgvector · BM25 · FlashRank',
        outcome:
          'Autonomous SRE agent with ArgoCD causal correlation, LLM guardrails, hybrid RAG (< 30ms), and kernel chaos.',
        metrics: 'Well-Architected 9.65/10 · MRR 1.000 · 84/84 Tests',
      },
    ],
  },
  impact: {
    heading: 'Where production stalls and how I fix it.',
    summary:
      'I started in technical support and telecom keeping critical systems online. Today I combine SRE practices, multicloud automation, and operational AI so engineering teams ship faster without raising risk.',
    highlights: [
      '12+ years in technology and production infrastructure operations',
      '620h+ of applied technical training across Cloud, Kubernetes, DevOps, and AI',
      'Postgraduate degree in Cybersecurity & Digital Business Protection (FIA, 2024)',
      'Based in São Paulo, available for remote or on-site engineering roles',
    ],
    items: [
      {
        id: 'drift',
        challenge: 'Inconsistent multicloud infrastructure',
        approach: 'Terraform, Helm and Ansible',
        solution:
          'Infrastructure as Code delivering consistency across AWS, OCI, and Azure while eliminating configuration drift and manual fixes.',
      },
      {
        id: 'deploys',
        challenge: 'Manual and risky deployments',
        approach: 'CI/CD with GitOps',
        solution:
          'Automated pipelines on GitHub Actions, GitLab CI, and Argo CD ensuring traceable changes, causal correlation, and reliable rollback.',
      },
      {
        id: 'visibility',
        challenge: 'Blind spots in production',
        approach: '3D observability',
        solution:
          'Prometheus, Grafana, Zabbix, ELK Stack, OpenTelemetry, and Jaeger connecting metrics, logs, and traces before customer impact.',
      },
      {
        id: 'scale',
        challenge: 'Operations that cannot scale with the team',
        approach: 'Guardrailed SRE agents',
        solution:
          'Operational automation with OODA agents, hybrid RAG, and Human-in-the-Loop approvals removing repetitive toil from on-call teams.',
      },
    ],
  },
  caseStudy: {
    heading: 'Autonomous SRE agent with hybrid RAG and kernel chaos.',
    description:
      'My flagship open-source project (sre_rag_agent v5.0.1): an enterprise SRE platform uniting autonomous OODA triage, ArgoCD causal deployment correlation, hybrid pgvector RAG, real Linux cgroups fault injection, and Zero-Trust Kubernetes hardening.',
    repoCtaLabel: 'Explore sre_rag_agent on GitHub',
    repoHref: 'https://github.com/magnomct/sre_rag_agent',
    repoMeta: 'github.com/magnomct/sre_rag_agent · v5.0.1 · Well-Architected 9.65/10 · 84/84 Tests',
    dockerHubLabel: 'Docker Hub: carlosmagnogcs/sre-rag-api:5.0.1 (387 MB CPU-only)',
    dockerHubHref: 'https://hub.docker.com/r/carlosmagnogcs/sre-rag-api',
    imageAlt:
      'Interactive data-flow diagram of sre_rag_agent v5.0.1 connecting OODA Agent, Hybrid RAG, Chaos & Resilience, and Zero-Trust & KEDA through the Redis 7 SSE bus.',
    steps: [
      {
        id: 'ooda',
        label: 'OODA & GitOps',
        title: 'Closed-loop triage with ArgoCD correlation and LLM guardrails',
        description:
          'Alertmanager triggers the OODA loop with fingerprint deduplication and causal ArgoCD deployment correlation (HMAC-SHA256). Pluggable Ollama/OpenAI adapter guarded by an action whitelist, stateful HITL gate, and continuous Postmortem re-indexing.',
        component: 'FastAPI · Alertmanager · ArgoCD HMAC · Ollama Guardrails · HITL',
      },
      {
        id: 'rag',
        label: 'Hybrid RAG',
        title: 'Three-stage retrieval under 30ms achieving 1.000 MRR',
        description:
          'Dense semantic search on PostgreSQL 15 pgvector HNSW (< 2ms) fused with technical BM25Okapi (exit_code=137, hashes, pod names) via RRF (k=60) and FlashRank neural re-ranking across 16 SRE runbooks and historical postmortems.',
        component: 'pgvector HNSW · Tech BM25 · FlashRank · 14 SRE-Eval Scenarios',
      },
      {
        id: 'chaos',
        label: 'Chaos & Resilience',
        title: 'Real Linux kernel faults and auto-recovering Redis circuit breaker',
        description:
          'Controlled cgroups v2 fault injection (stress-ng OOM, CFS CPU throttle, tc netem latency) protected by a 60s Dead Man Switch, paired with an auto-recovering Redis circuit breaker (30s cooldown) and live SLO Burn Rate tracking.',
        component: 'Linux cgroups · tc netem · Redis CB 30s · SLO Burn Rate',
      },
      {
        id: 'secops',
        label: 'Zero-Trust & KEDA',
        title: 'Scoped STRICT mTLS, anti-5xx KEDA, and hardened StatefulSets',
        description:
          'Helm v0.5.1, Terraform OCI OKE, and Argo CD with KEDA PromQL guarded against HTTP 5xx scale-out loops (status_code!~"5.."), scoped Istio STRICT mTLS compatible with cert-manager ACME, ESO/Vault, and PSS Restricted across API, PostgreSQL, and Redis.',
        component: 'Helm v0.5.1 · Istio mTLS · KEDA !5xx · cert-manager · PSS Restricted',
      },
    ],
    stackHeading: 'Project architecture and stack',
    stackItems: [
      'Python 3.12, multi-worker FastAPI ASGI, PostgreSQL 15 (pgvector HNSW), and Redis 7 (Pub/Sub + 30s CB)',
      'Kubernetes (Kind / OCI OKE), Helm 3 (v0.5.1), Terraform OCI, Argo CD HMAC, and anti-5xx KEDA PromQL',
      'OpenTelemetry (OTLP/gRPC), Jaeger, Prometheus, Alertmanager, Grafana, and correlated JSON logs',
      'Scoped Istio STRICT mTLS, cert-manager ACME, ESO/Vault, SealedSecrets, PSS Restricted, and Trivy',
    ],
    outcomesHeading: 'Verified v5.0.1 benchmarks and hardening',
    outcomesItems: [
      '9.65/10 Cloud Well-Architected v5.0 score across all 6 pillars (9.9 in Reliability, 9.8 in Security)',
      '100% Hit Rate@K, 1.000 MRR, 80% Context Precision, and 85.2/100 Composite Score across 14 SRE-Eval scenarios',
      '84/84 pytest suite (including OpenAPI 3.x Contract Fuzzing and Helm v5 policy tests) + 12/12 SEC-008 audits',
      'Published on Docker Hub (carlosmagnogcs/sre-rag-api:5.0.1) at 387 MB CPU-only with 0 Trivy CVEs',
    ],
  },
  stack: {
    heading: 'Five cloud providers and a production-ready stack.',
    description:
      'Hands-on multicloud fluency paired with orchestration, GitOps delivery, Zero-Trust security, observability, and applied AI tooling.',
    tabs: {
      cloud: 'Cloud Platforms',
      devops: 'DevOps & SRE',
      devsecops: 'DevSecOps & Zero-Trust',
      ai: 'AI in Operations',
    },
    cloudPlatforms: [
      {
        name: 'AWS',
        scope: 'AWS CLF-C02 Certified (2026)',
        description:
          'EC2, IAM, S3, RDS, Lambda, and CloudWatch across 4 structured training tracks from 2022 to 2026 with real migration and automation labs.',
        highlight: 'AWS Certified Cloud Practitioner (CLF-C02) · Issued Dec 16, 2026',
      },
      {
        name: 'Oracle Cloud (OCI)',
        scope: 'Two official 2026 certifications',
        description:
          'Application deployments on OCI Compute and OCI OKE Kubernetes clusters provisioned with Terraform, backed by certified cloud and AI foundations.',
        highlight: 'OCI AI Foundations Associate & OCI Foundations Associate 2026',
      },
      {
        name: 'Microsoft Azure',
        scope: 'Compute, networking, storage, and identity',
        description:
          'Hands-on delivery through the Azure Assemble Challenge (TFTEC Cloud) building compute, virtual networks, storage, and access controls.',
      },
      {
        name: 'Huawei Cloud',
        scope: 'HCIA Cloud Services certification',
        description:
          'Certified through the MCTI and Softex program, strengthening cross-cloud architectural comparison across major global providers.',
      },
      {
        name: 'Google Cloud (GCP)',
        scope: 'Generative AI with Gemini',
        description:
          'Google Gemini developer immersion (Alura + Google) focused on integrating generative AI into code and infrastructure workflows.',
      },
      {
        name: 'Multicloud Judgment',
        scope: 'Provider choice by workload fit',
        description:
          'Dedicated MultiCloud DevOps and AI workshops comparing architectures and selecting services by engineering trade-offs rather than habit.',
      },
    ],
    devopsStack: [
      {
        title: 'Containers & Orchestration',
        tools: ['Kubernetes', 'Docker', 'Karpenter', 'Amazon EKS', 'OCI OKE', 'KEDA'],
        summary:
          'Elastic cluster and SLI-driven autoscaling (with anti-5xx protection), lean multi-stage images, and resilient production scheduling.',
      },
      {
        title: 'Infrastructure as Code',
        tools: ['Terraform', 'Helm 3', 'Ansible'],
        summary:
          'Declarative multicloud provisioning, hardened Helm chart packaging, and repeatable configuration with zero manual drift.',
      },
      {
        title: 'CI/CD & GitOps',
        tools: ['GitHub Actions', 'GitLab CI', 'Argo CD', 'Kustomize'],
        summary:
          'Automated delivery pipelines with Git as source of truth, HMAC-SHA256 webhooks, continuous reconciliation, and predictable rollbacks.',
      },
      {
        title: '3D Observability',
        tools: ['OpenTelemetry', 'Jaeger', 'Prometheus', 'Alertmanager', 'Grafana', 'ELK Stack'],
        summary:
          'RED/USE metrics, OTLP/gRPC distributed tracing, correlated JSON logs, and dashboards aligned to SLOs and Error Budgets.',
      },
    ],
    devsecopsStack: [
      {
        title: 'Service Mesh & Automated TLS',
        stack: 'Istio (STRICT mTLS) · cert-manager ACME · NetworkPolicies',
        description:
          'Scoped mutual TLS between workloads, L3/L4 Zero-Trust network segmentation, and proactive 720h TLS certificate renewal compatible with HTTP-01 solvers.',
      },
      {
        title: 'Enterprise Secret Management',
        stack: 'External Secrets (ESO) · HashiCorp Vault · AWS SM · SealedSecrets',
        description:
          'Zero plaintext secrets in GitOps repositories, HMAC-SHA256 webhook verification, and constant-time Bearer token validation.',
      },
      {
        title: 'Workload & Runtime Hardening',
        stack: 'Kubernetes PSS Restricted · Non-Root StatefulSets · Nginx Anti-ReDoS',
        description:
          'Read-only root filesystems, dropped Linux capabilities, RuntimeDefault seccomp profiles, bounded ephemeral storage, and reverse-proxy perimeter defense.',
      },
      {
        title: 'Supply Chain & Continuous Audit',
        stack: 'Trivy (0 CVEs) · Bandit · Ruff · OpenAPI Fuzzing · Pre-Commit',
        description:
          'Continuous container and dependency CVE scanning, OpenAPI 3.x contract fuzzing, and automated compliance gates (SEC-001 through SEC-008).',
      },
    ],
    aiCapabilities: [
      {
        title: 'Autonomous OODA SRE Agent',
        stack: 'sre_rag_agent v5.0.1 · ArgoCD Correlation · Ollama/OpenAI · HITL',
        description:
          'Closed-loop incident triage wired into Alertmanager, Prometheus, and Kubernetes with deterministic action guardrails and human approvals.',
      },
      {
        title: 'Low-latency hybrid RAG',
        stack: 'pgvector HNSW · Tech BM25Okapi · RRF · FlashRank · MRR 1.000',
        description:
          'Dense vector and technical lexical retrieval with neural re-ranking, continuous Postmortem re-indexing, and automated 14-scenario evaluation.',
      },
      {
        title: 'Agent engineering and automation',
        stack: '269h ONE AI FOR TECH · LangChain · LangGraph · n8n',
        description:
          'Intensive applied AI training (Alura + Oracle, 2026) focused on multi-step operational agents and workflow automation.',
      },
      {
        title: 'AI-assisted Cloud DevOps',
        stack: 'Claude Code · NVIDIA NIM · Amazon EKS · Argo CD',
        description:
          'Pairing AI agents with Kubernetes, manifest reviews, and GitOps workflows for faster safe delivery.',
      },
    ],
  },
  credentials: {
    heading: 'Certifications, education, and continuous progression.',
    description:
      'Verifiable credentials backing day-to-day execution in cloud architecture, cybersecurity, and site reliability.',
    tableHeaders: {
      credential: 'Certification',
      issuer: 'Issuer and validity',
      status: 'Status',
    },
    statusLabels: {
      issued: 'Issued',
      preparing: 'Preparing',
    },
    certifications: [
      {
        status: 'issued',
        title: 'AWS Certified Cloud Practitioner (CLF-C02)',
        issuer: 'Amazon Web Services · Issued Dec 16, 2026, valid until Dec 2029',
        details: 'AWS cloud fundamentals, shared responsibility security model, global infrastructure, and cost governance.',
      },
      {
        status: 'issued',
        title: 'Oracle Cloud Infrastructure Certified AI Foundations Associate',
        issuer: 'Oracle University · Issued Sep 2026, valid until Sep 2028',
        details: 'AI, machine learning, and generative AI services on OCI.',
      },
      {
        status: 'issued',
        title: 'Oracle Cloud Infrastructure Foundations Associate 2026',
        issuer: 'Oracle University · Issued Sep 2026, valid until 2028',
        details: 'Core OCI cloud architecture, networking, compute, security, and governance.',
      },
      {
        status: 'issued',
        title: 'HCIA Cloud Services',
        issuer: 'Huawei / MCTI / Softex',
        details: 'Public cloud core services and multicloud operations fundamentals.',
      },
      {
        status: 'preparing',
        title: 'AWS Certified Solutions Architect Associate',
        issuer: 'Amazon Web Services · Track in progress',
        details: 'EC2, IAM, S3, RDS, Lambda, and highly available AWS architectures.',
      },
    ],
    educationHeading: 'Academic background',
    education: [
      {
        degree: 'Postgraduate in Cybersecurity & Digital Business Protection',
        institution: 'FIA',
        year: '2024',
      },
      {
        degree: "Bachelor's in Information Systems",
        institution: 'Faculdade Impacta de Tecnologia',
        year: '2013',
      },
    ],
    trainingNote:
      '620h+ in applied technical tracks covering AWS, OCI, AI, DevOps, and Kubernetes.',
    trajectoryHeading: 'Technical progression (2013 to 2026)',
    milestones: [
      {
        year: '2013',
        intensity: 18,
        title: 'Information Systems foundation',
        description:
          'Completed Information Systems degree at Faculdade Impacta, building strong software, systems, and networking fundamentals.',
      },
      {
        year: '2019',
        intensity: 26,
        title: 'Telecom infrastructure operations',
        description:
          'Moved into telecom operations and critical infrastructure support under strict availability expectations.',
      },
      {
        year: '2022',
        intensity: 54,
        title: 'Cloud and DevOps transition',
        description:
          'Completed AWS bootcamps and hands-on cloud labs, launching a focused transition into cloud engineering.',
      },
      {
        year: '2023',
        intensity: 62,
        title: 'Full operations stack',
        description:
          'Built fluency across Kubernetes, Docker, Terraform, and automated CI/CD delivery pipelines.',
      },
      {
        year: '2024',
        intensity: 68,
        title: 'Cybersecurity and observability',
        description:
          'Completed FIA Cybersecurity postgraduate studies while applying Ansible, ELK Stack, and Grafana in production.',
      },
      {
        year: '2025',
        intensity: 76,
        title: 'Multicloud DevOps and early AI agents',
        description:
          'Expanded hands-on scope into Azure and GCP while integrating LangChain into operational automation.',
      },
      {
        year: '2026',
        intensity: 100,
        title: 'sre_rag_agent v5.0.1 and AWS + OCI certifications',
        description:
          'Earned AWS Cloud Practitioner (CLF-C02), OCI AI Foundations, and OCI Foundations 2026 certifications; released sre_rag_agent v5.0.1 on GitHub and Docker Hub with OODA + ArgoCD, 1.000 MRR, Linux cgroups chaos, anti-5xx KEDA, and Istio STRICT mTLS.',
        highlight: true,
      },
    ],
    publicWorkHeading: 'Documented public work',
    publicWork: [
      {
        platform: 'GitHub (Flagship Project)',
        handle: 'magnomct/sre_rag_agent',
        href: 'https://github.com/magnomct/sre_rag_agent',
        description:
          'SRE platform v5.0.1 with OODA agent, hybrid RAG (1.000 MRR), kernel chaos, 84/84 tests, and 9.65/10 Well-Architected compliance.',
      },
      {
        platform: 'Docker Hub (Production)',
        handle: 'carlosmagnogcs/sre-rag-api:5.0.1',
        href: 'https://hub.docker.com/r/carlosmagnogcs/sre-rag-api',
        description:
          'Multi-stage 387 MB CPU-only image published with SHA-256 digest, hardened for PSS Restricted, and verified with 0 Trivy CVEs.',
      },
      {
        platform: 'Medium',
        handle: '@carlosmagnocloud',
        href: 'https://medium.com/@carlosmagnocloud',
        description:
          'Technical articles documenting real AWS migrations, IAM automation, Elastic Beanstalk deployments, and Terraform with Ansible.',
      },
    ],
  },
  contact: {
    heading: 'Need stronger cloud reliability and scale?',
    description:
      'Available for Cloud Engineer, SRE, DevOps, or Platform Engineer roles, remote or in São Paulo. Let us talk about your infrastructure.',
    availability:
      'Open to full-time and contract roles focused on multicloud infrastructure, platform automation, and AI applied to operations.',
    rolesLine: 'Cloud Engineer · SRE · DevOps Engineer · Platform Engineer',
    primaryCta: 'Message on LinkedIn',
    primaryCtaHref: 'https://www.linkedin.com/in/carlosmagnogcs',
    channels: [
      {
        label: 'LinkedIn',
        value: 'linkedin.com/in/carlosmagnogcs',
        href: 'https://www.linkedin.com/in/carlosmagnogcs',
      },
      {
        label: 'Flagship Project',
        value: 'github.com/magnomct/sre_rag_agent',
        href: 'https://github.com/magnomct/sre_rag_agent',
      },
      {
        label: 'Docker Hub',
        value: 'hub.docker.com/r/carlosmagnogcs/sre-rag-api',
        href: 'https://hub.docker.com/r/carlosmagnogcs/sre-rag-api',
      },
      {
        label: 'GitHub',
        value: 'github.com/magnomct',
        href: 'https://github.com/magnomct',
      },
      {
        label: 'Medium',
        value: '@carlosmagnocloud',
        href: 'https://medium.com/@carlosmagnocloud',
      },
      {
        label: 'Location',
        value: 'São Paulo, Brazil',
      },
    ],
    footerNote: 'Carlos Magno Cordeiro · Cloud Engineer, SRE & DevOps',
  },
};
