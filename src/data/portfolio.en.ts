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
        tools: 'Terraform · Ansible · Kubernetes · EKS · KEDA · Argo CD',
        outcome:
          'Versioned infrastructure without configuration drift and GitOps delivery pipelines with safe, auditable rollbacks.',
        metrics: 'Zero manual deploys · Reproducible environments',
      },
      {
        id: 'observability',
        label: 'Observability',
        tools: 'OpenTelemetry · Jaeger · Prometheus · Grafana · ELK Stack',
        outcome:
          'Actionable metrics, structured logs, and distributed traces built to catch anomalies before users feel degradation.',
        metrics: '12+ years supporting telecom and critical IT operations',
      },
      {
        id: 'ai-ops',
        label: 'AI Ops',
        tools: 'sre_rag_agent v5.0 · OODA Agent · pgvector · BM25 · FlashRank',
        outcome:
          'Autonomous SRE agent with hybrid RAG (< 30ms), Linux kernel chaos engineering, and closed-loop incident triage.',
        metrics: 'Well-Architected 9.65/10 · 100% Hit Rate@K · Open Source',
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
        approach: 'Terraform and Ansible',
        solution:
          'Infrastructure as Code delivering consistency across AWS, OCI, and Azure while eliminating configuration drift and manual fixes.',
      },
      {
        id: 'deploys',
        challenge: 'Manual and risky deployments',
        approach: 'CI/CD with GitOps',
        solution:
          'Automated pipelines on GitHub Actions, GitLab CI, and Argo CD ensuring traceable changes, peer review, and reliable rollback.',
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
        approach: 'Autonomous SRE agents',
        solution:
          'Operational automation with OODA agents, hybrid RAG, and Human-in-the-Loop approvals removing repetitive toil from on-call teams.',
      },
    ],
  },
  caseStudy: {
    heading: 'Autonomous SRE agent with hybrid RAG and kernel chaos.',
    description:
      'My flagship open-source project (sre_rag_agent v5.0): a full SRE engineering lab combining autonomous OODA incident triage, hybrid vector search on PostgreSQL pgvector, real Linux cgroups fault injection, and hardened Kubernetes security.',
    repoCtaLabel: 'Explore sre_rag_agent on GitHub',
    repoHref: 'https://github.com/magnomct/sre_rag_agent',
    repoMeta: 'github.com/magnomct/sre_rag_agent · v5.0 · Well-Architected 9.65/10',
    imageAlt:
      'Architectural rendering of distributed cloud compute blocks and vector indexing paths illuminated with cyan light on a deep navy surface.',
    steps: [
      {
        id: 'ooda',
        label: 'OODA Agent',
        title: 'Closed-loop triage with native tool calling and HITL guardrails',
        description:
          'Observe, Orient, Decide, and Act incident responder triggered by Alertmanager, executing Prometheus, Kubernetes, and runbook tools with Human-in-the-Loop approvals and real-time Redis Pub/Sub SSE streaming.',
        component: 'FastAPI · OODA Loop · Alertmanager · Redis SSE',
      },
      {
        id: 'rag',
        label: 'Hybrid RAG',
        title: 'Three-stage retrieval running under 30ms',
        description:
          'Dense semantic search on PostgreSQL 15 pgvector HNSW (< 2ms) fused with BM25Okapi lexical search via RRF (k=60) and re-ranked with FlashRank Cross-Encoder over SRE runbooks and postmortems.',
        component: 'pgvector HNSW · BM25Okapi · FlashRank · MiniLM',
      },
      {
        id: 'chaos',
        label: 'Chaos & SLOs',
        title: 'Real Linux kernel fault injection with a safety harness',
        description:
          'Kernel-level chaos targeting Linux cgroups (stress-ng OOM, CFS CPU throttle, tc netem latency) protected by a mandatory 60-second Dead Man Switch alongside live SLO and Error Budget burn-rate tracking.',
        component: 'Linux cgroups · stress-ng · tc netem · SLO Burn Rate',
      },
      {
        id: 'secops',
        label: 'Cloud & SecOps',
        title: 'Hardened Kubernetes, 3D tracing, and 70% smaller containers',
        description:
          'Declarative Helm, Terraform, Argo CD, and KEDA SLI autoscaling paired with OpenTelemetry + Jaeger tracing, Pod Security Standards (Restricted), STRICT mTLS, External Secrets (Vault/AWS SM), and a 387 MB CPU-only PyTorch build.',
        component: 'Kubernetes · Helm · KEDA · OTel · PSS Restricted',
      },
    ],
    stackHeading: 'Project architecture and stack',
    stackItems: [
      'Python 3.12, FastAPI ASGI, PostgreSQL 15 (pgvector HNSW), and Redis',
      'Kubernetes, Helm, Terraform, Argo CD, and SLI-driven KEDA autoscaling',
      'OpenTelemetry, Jaeger, Prometheus, Alertmanager, and correlated JSON logs',
      'PSS Restricted, zero-trust NetworkPolicies, STRICT mTLS, ESO/Vault, and Trivy',
    ],
    outcomesHeading: 'Verified benchmarks and outcomes',
    outcomesItems: [
      '9.65/10 Cloud Well-Architected v4.0 score across all 6 pillars (9.9 in Reliability)',
      '100% Hit Rate@K, 0.925 MRR, and 100% Safety Score on automated RAG evaluation',
      'Over 70% Docker image reduction with CPU-only PyTorch multi-stage build (387 MB)',
      '16 production incident scenarios and 12/12 passing continuous security audits',
    ],
  },
  stack: {
    heading: 'Five cloud providers and a production-ready stack.',
    description:
      'Hands-on multicloud fluency paired with proven orchestration, GitOps delivery, observability, and applied AI tooling.',
    tabs: {
      cloud: 'Cloud Platforms',
      devops: 'DevOps & SRE Stack',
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
          'Application deployment on OCI Compute, infrastructure automation, and verified cloud and AI architecture foundations.',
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
        tools: ['Kubernetes', 'Docker', 'Karpenter', 'Amazon EKS', 'KEDA'],
        summary:
          'Elastic cluster and SLI-driven autoscaling, lean multi-stage images, and resilient production scheduling.',
      },
      {
        title: 'Infrastructure as Code',
        tools: ['Terraform', 'Helm', 'Ansible'],
        summary:
          'Declarative multicloud provisioning, hardened chart packaging, and repeatable configuration with zero manual drift.',
      },
      {
        title: 'CI/CD & GitOps',
        tools: ['GitHub Actions', 'GitLab CI', 'Argo CD', 'Kustomize'],
        summary:
          'Automated delivery pipelines with Git as source of truth, Trivy security scanning, and predictable rollbacks.',
      },
      {
        title: '3D Observability',
        tools: ['OpenTelemetry', 'Jaeger', 'Prometheus', 'Grafana', 'ELK Stack', 'Zabbix'],
        summary:
          'Metrics, distributed tracing, correlated logs, and operational dashboards aligned to SLOs and Error Budgets.',
      },
    ],
    aiCapabilities: [
      {
        title: 'Autonomous OODA SRE Agent',
        stack: 'sre_rag_agent v5.0 · Tool Calling · HITL · Redis SSE',
        description:
          'Closed-loop incident triage wired into Alertmanager, Prometheus, and Kubernetes with human approval controls.',
      },
      {
        title: 'Low-latency hybrid RAG',
        stack: 'pgvector HNSW · BM25Okapi · RRF · FlashRank',
        description:
          'Dense vector and lexical retrieval combined with neural re-ranking and automated Hit Rate@K and MRR evaluation.',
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
        title: 'sre_rag_agent v5.0 and AWS + OCI certifications',
        description:
          'Earned AWS Cloud Practitioner (CLF-C02), OCI AI Foundations, and OCI Foundations 2026 certifications; shipped sre_rag_agent v5.0 with OODA agent, pgvector HNSW, Linux cgroups chaos, KEDA, OpenTelemetry, and Argo CD.',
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
          'Autonomous SRE agent featuring hybrid RAG, Linux kernel chaos engineering, OpenTelemetry tracing, KEDA, and 9.65/10 Well-Architected compliance.',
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
