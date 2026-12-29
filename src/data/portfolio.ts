import type { PortfolioContent } from '@/types';

export const portfolioPt: PortfolioContent = {
  nav: {
    brand: 'Carlos Magno',
    skipToContent: 'Pular para o conteúdo principal',
    links: [
      { href: '#impacto', label: 'Impacto' },
      { href: '#case-rag', label: 'SRE Agent' },
      { href: '#stack', label: 'Stack' },
      { href: '#credenciais', label: 'Credenciais' },
    ],
    contactLabel: 'Contato',
  },
  hero: {
    headline: 'Cloud e SRE para sistemas que não podem parar.',
    intro:
      'Carlos Magno Cordeiro. 12+ anos em infraestrutura crítica com AWS, OCI, Azure, Kubernetes, Terraform e agentes de IA em produção.',
    primaryCta: 'Conectar no LinkedIn',
    primaryCtaHref: 'https://www.linkedin.com/in/carlosmagnogcs',
    stageLabel: 'Camadas de atuação em produção',
    layers: [
      {
        id: 'multicloud',
        label: 'Multicloud',
        tools: 'AWS · Oracle Cloud (OCI) · Azure · Huawei Cloud · GCP',
        outcome:
          'Arquitetura padronizada em 5 provedores, escolhendo cada serviço pelo requisito real de carga e custo.',
        metrics: '5 provedores em prática · Certificado AWS + 2x OCI 2026',
      },
      {
        id: 'k8s-iac',
        label: 'Kubernetes & IaC',
        tools: 'Terraform · Helm · Kubernetes · EKS · KEDA · Argo CD',
        outcome:
          'Infraestrutura versionada sem drift de configuração, GitOps declarativo e autoscaling orientado a SLIs.',
        metrics: 'Zero deploy manual · Istio STRICT mTLS & PSS Restricted',
      },
      {
        id: 'observability',
        label: 'Observabilidade',
        tools: 'OpenTelemetry · Jaeger · Prometheus · Grafana · Alertmanager',
        outcome:
          'Métricas, logs estruturados e tracing distribuído conectados a alertas closed-loop antes do impacto ao usuário.',
        metrics: '12+ anos operando ambientes críticos de telecom e TI',
      },
      {
        id: 'ai-ops',
        label: 'IA Ops',
        tools: 'sre_rag_agent v5.0.1 · OODA Agent · pgvector · BM25 · FlashRank',
        outcome:
          'Agente SRE autônomo com correlação ArgoCD, guardrails LLM, RAG híbrido (< 30ms) e Chaos no kernel Linux.',
        metrics: 'Well-Architected 9.65/10 · MRR 1.000 · 84/84 Tests',
      },
    ],
  },
  impact: {
    heading: 'Onde a operação trava e como eu destravo.',
    summary:
      'Comecei em suporte técnico e telecomunicações sustentando ambientes de missão crítica. Hoje uno engenharia SRE, automação multicloud e IA operacional para equipes entregarem mais sem aumentar o risco.',
    highlights: [
      '12+ anos de atuação em tecnologia e operações em produção',
      '620h+ de capacitação técnica aplicada em Cloud, Kubernetes, DevOps e IA',
      'Pós-graduação em Cibersegurança e Proteção Digital de Negócios (FIA, 2024)',
      'Baseado em São Paulo, disponível para projetos remotos ou presenciais',
    ],
    items: [
      {
        id: 'drift',
        challenge: 'Infraestrutura multicloud sem padrão',
        approach: 'Terraform, Helm e Ansible',
        solution:
          'Infraestrutura como código criando consistência entre AWS, OCI e Azure, eliminando drift de configuração e setups manuais.',
      },
      {
        id: 'deploys',
        challenge: 'Deploys manuais e arriscados',
        approach: 'CI/CD com GitOps',
        solution:
          'Pipelines com GitHub Actions, GitLab CI e Argo CD garantindo mudanças rastreáveis, correlação causal e rollback seguro.',
      },
      {
        id: 'visibility',
        challenge: 'Falta de visibilidade em produção',
        approach: 'Observabilidade 3D',
        solution:
          'Prometheus, Grafana, Zabbix, ELK Stack, OpenTelemetry e Jaeger conectando métricas, logs e traces antes do impacto ao cliente.',
      },
      {
        id: 'scale',
        challenge: 'Operação que não escala com o time',
        approach: 'Agentes SRE com guardrails',
        solution:
          'Automação operacional com agentes OODA, RAG híbrido e aprovações Human-in-the-Loop removendo tarefas repetitivas do plantão.',
      },
    ],
  },
  caseStudy: {
    heading: 'Agente SRE autônomo com RAG híbrido e Chaos no kernel.',
    description:
      'Meu projeto principal em código aberto (sre_rag_agent v5.0.1): plataforma enterprise de engenharia SRE unindo triagem autônoma OODA, correlação causal de deploys ArgoCD, RAG híbrido em pgvector, injeção real de falhas em cgroups Linux e hardening Zero-Trust em Kubernetes.',
    repoCtaLabel: 'Ver sre_rag_agent no GitHub',
    repoHref: 'https://github.com/magnomct/sre_rag_agent',
    repoMeta: 'github.com/magnomct/sre_rag_agent · v5.0.1 · Well-Architected 9.65/10 · 84/84 Tests',
    dockerHubLabel: 'Docker Hub: carlosmagnogcs/sre-rag-api:5.0.1 (387 MB CPU-only)',
    dockerHubHref: 'https://hub.docker.com/r/carlosmagnogcs/sre-rag-api',
    imageAlt:
      'Diagrama interativo de fluxo de dados do sre_rag_agent v5.0.1 conectando OODA Agent, Hybrid RAG, Chaos & Resiliência e Zero-Trust & KEDA ao barramento Redis 7 SSE.',
    steps: [
      {
        id: 'ooda',
        label: 'OODA & GitOps',
        title: 'Triagem closed-loop com correlação ArgoCD e guardrails LLM',
        description:
          'Alertmanager aciona o ciclo OODA com deduplicação por fingerprint e correlação causal de deploys ArgoCD (HMAC-SHA256). Adaptador plugável Ollama/OpenAI protegido por whitelist determinística, gate HITL persistente e re-indexação contínua de Postmortems.',
        component: 'FastAPI · Alertmanager · ArgoCD HMAC · Ollama Guardrails · HITL',
      },
      {
        id: 'rag',
        label: 'RAG Híbrido',
        title: 'Recuperação em 3 estágios abaixo de 30ms com MRR 1.000',
        description:
          'Busca semântica densa em PostgreSQL 15 pgvector HNSW (< 2ms) combinada com BM25Okapi técnico (exit_code=137, hashes e nomes de pods) via RRF (k=60) e re-ranking neural FlashRank sobre 16 runbooks e postmortems históricos.',
        component: 'pgvector HNSW · Tech BM25 · FlashRank · 14 SRE-Eval Scenarios',
      },
      {
        id: 'chaos',
        label: 'Chaos & Resiliência',
        title: 'Falhas reais no kernel Linux e circuit breaker auto-recuperável',
        description:
          'Injeção controlada em cgroups v2 (stress-ng OOM, CFS CPU throttle e latência tc netem) protegida por Dead Man Switch de 60s, somada ao circuit breaker auto-recuperável do Redis (cooldown 30s) e cálculo ao vivo de SLO Burn Rate.',
        component: 'Linux cgroups · tc netem · Redis CB 30s · SLO Burn Rate',
      },
      {
        id: 'secops',
        label: 'Zero-Trust & KEDA',
        title: 'Mesh STRICT mTLS, KEDA anti-5xx e StatefulSets endurecidos',
        description:
          'Helm v0.5.1, Terraform OCI OKE e Argo CD com KEDA PromQL protegido contra loops de erro HTTP 5xx (status_code!~"5.."), Istio STRICT mTLS seletivo compatível com cert-manager ACME, ESO/Vault e PSS Restricted na API, PostgreSQL e Redis.',
        component: 'Helm v0.5.1 · Istio mTLS · KEDA !5xx · cert-manager · PSS Restricted',
      },
    ],
    stackHeading: 'Arquitetura e stack do projeto',
    stackItems: [
      'Python 3.12, FastAPI ASGI multi-worker, PostgreSQL 15 (pgvector HNSW) e Redis 7 (Pub/Sub + CB 30s)',
      'Kubernetes (Kind / OCI OKE), Helm 3 (v0.5.1), Terraform OCI, Argo CD HMAC e KEDA PromQL anti-5xx',
      'OpenTelemetry (OTLP/gRPC), Jaeger, Prometheus, Alertmanager, Grafana e logs JSON correlacionados',
      'Istio STRICT mTLS seletivo, cert-manager ACME, ESO/Vault, SealedSecrets, PSS Restricted e Trivy',
    ],
    outcomesHeading: 'Benchmarks e hardening v5.0.1 verificados',
    outcomesItems: [
      'Avaliação Cloud Well-Architected v5.0 de 9.65/10 nos 6 pilares (9.9 em Reliability, 9.8 em Security)',
      '100% Hit Rate@K, 1.000 MRR, 80% Context Precision e 85.2/100 Composite Score em 14 cenários SRE-Eval',
      '84/84 testes pytest (incluindo OpenAPI 3.x Contract Fuzzing e políticas Helm v5) + 12/12 auditorias SEC-008',
      'Imagem publicada no Docker Hub (carlosmagnogcs/sre-rag-api:5.0.1) com 387 MB CPU-only e 0 CVEs no Trivy',
    ],
  },
  stack: {
    heading: 'Cinco nuvens e uma stack pronta para produção.',
    description:
      'Experiência prática em múltiplos provedores combinada com orquestração, entrega GitOps, segurança Zero-Trust, observabilidade e automação com IA.',
    tabs: {
      cloud: 'Plataformas Cloud',
      devops: 'DevOps & SRE',
      devsecops: 'DevSecOps & Zero-Trust',
      ai: 'IA em Operações',
    },
    cloudPlatforms: [
      {
        name: 'AWS',
        scope: 'Certificação AWS CLF-C02 (2026)',
        description:
          'EC2, IAM, S3, RDS, Lambda e CloudWatch. Trajetória de 4 formações completas de 2022 a 2026 com projetos reais de migração e automação.',
        highlight: 'AWS Certified Cloud Practitioner (CLF-C02) · Emitida 16/dez/2026',
      },
      {
        name: 'Oracle Cloud (OCI)',
        scope: 'Duas certificações oficiais 2026',
        description:
          'Deploy de aplicações em OCI Compute e clusters Kubernetes OCI OKE provisionados com Terraform, apoiados por fundação certificada em nuvem e IA.',
        highlight: 'OCI AI Foundations Associate e OCI Foundations Associate 2026',
      },
      {
        name: 'Microsoft Azure',
        scope: 'Compute, rede, storage e identidade',
        description:
          'Atuação prática no Desafio Azure Assemble (TFTEC Cloud) estruturando computação, redes virtuais, armazenamento e governança de acesso.',
      },
      {
        name: 'Huawei Cloud',
        scope: 'Certificação HCIA Cloud Services',
        description:
          'Formação validada pelo programa MCTI e Softex, ampliando leitura arquitetural sobre diferentes provedores globais.',
      },
      {
        name: 'Google Cloud (GCP)',
        scope: 'IA generativa com Gemini',
        description:
          'Imersão em desenvolvimento com Google Gemini (Alura + Google), integrando modelos generativos a fluxos de infraestrutura e código.',
      },
      {
        name: 'Decisão Multicloud',
        scope: 'Arquitetura por caso de uso',
        description:
          'Workshops dedicados de MultiCloud DevOps e IA comparando trade-offs técnicos e escolhendo o provedor adequado por necessidade real.',
      },
    ],
    devopsStack: [
      {
        title: 'Containers e Orquestração',
        tools: ['Kubernetes', 'Docker', 'Karpenter', 'Amazon EKS', 'OCI OKE', 'KEDA'],
        summary:
          'Dimensionamento elástico de clusters por carga e SLIs (com proteção anti-5xx), imagens enxutas multi-stage e workloads resilientes.',
      },
      {
        title: 'Infraestrutura como Código',
        tools: ['Terraform', 'Helm 3', 'Ansible'],
        summary:
          'Provisionamento declarativo multicloud, charts endurecidos e automação de configuração sem drift.',
      },
      {
        title: 'CI/CD e GitOps',
        tools: ['GitHub Actions', 'GitLab CI', 'Argo CD', 'Kustomize'],
        summary:
          'Pipelines automatizados com estado desejado em Git, webhooks HMAC-SHA256, reconciliação contínua e rollback previsível.',
      },
      {
        title: 'Observabilidade 3D',
        tools: ['OpenTelemetry', 'Jaeger', 'Prometheus', 'Alertmanager', 'Grafana', 'ELK Stack'],
        summary:
          'Métricas RED/USE, tracing distribuído OTLP/gRPC, logs JSON correlacionados e painéis focados em SLOs e Error Budgets.',
      },
    ],
    devsecopsStack: [
      {
        title: 'Service Mesh e TLS Automatizado',
        stack: 'Istio (STRICT mTLS) · cert-manager ACME · NetworkPolicies',
        description:
          'Criptografia mútua seletiva entre pods, isolamento L3/L4 Zero-Trust e renovação preventiva de certificados TLS (720h) sem quebrar solvers HTTP-01.',
      },
      {
        title: 'Gestão Corporativa de Segredos',
        stack: 'External Secrets (ESO) · HashiCorp Vault · AWS SM · SealedSecrets',
        description:
          'Zero segredos em texto plano nos repositórios GitOps, autenticação HMAC-SHA256 em webhooks e comparação em tempo constante.',
      },
      {
        title: 'Hardening de Workloads e Runtime',
        stack: 'Kubernetes PSS Restricted · Non-Root StatefulSets · Nginx Anti-ReDoS',
        description:
          'Filesystem read-only, drop de todas as capabilities Linux, seccomp RuntimeDefault, cotas efêmeras e defesa perimetral no proxy reverso.',
      },
      {
        title: 'Supply Chain e Auditoria Contínua',
        stack: 'Trivy (0 CVEs) · Bandit · Ruff · OpenAPI Fuzzing · Pre-Commit',
        description:
          'Varredura contínua de vulnerabilidades em imagens e dependências, testes de contrato OpenAPI 3.x e gates automatizados de compliance (SEC-001 a SEC-008).',
      },
    ],
    aiCapabilities: [
      {
        title: 'Agente SRE OODA em produção',
        stack: 'sre_rag_agent v5.0.1 · ArgoCD Correlation · Ollama/OpenAI · HITL',
        description:
          'Triagem closed-loop ligada a Alertmanager, Prometheus e Kubernetes com guardrails determinísticos anti-alucinação e aprovações humanas.',
      },
      {
        title: 'RAG híbrido de baixa latência',
        stack: 'pgvector HNSW · Tech BM25Okapi · RRF · FlashRank · MRR 1.000',
        description:
          'Busca densa e lexical técnica com re-ranking neural, re-indexação contínua de Postmortems e benchmark automatizado em 14 cenários.',
      },
      {
        title: 'Engenharia de agentes e automação',
        stack: '269h ONE AI FOR TECH · LangChain · LangGraph · n8n',
        description:
          'Formação intensiva (Alura + Oracle, 2026) aplicada a agentes multi-etapa e workflows operacionais sem fricção.',
      },
      {
        title: 'DevOps na nuvem assistido por IA',
        stack: 'Claude Code · NVIDIA NIM · Amazon EKS · Argo CD',
        description:
          'Integração de agentes ao ciclo de infraestrutura, revisão de manifestos e aceleração segura de entregas GitOps.',
      },
    ],
  },
  credentials: {
    heading: 'Certificações, formação e evolução contínua.',
    description:
      'Credenciais verificáveis que sustentam a prática diária em nuvem, segurança digital e engenharia de confiabilidade.',
    tableHeaders: {
      credential: 'Certificação',
      issuer: 'Instituição e validade',
      status: 'Status',
    },
    statusLabels: {
      issued: 'Emitida',
      preparing: 'Em preparação',
    },
    certifications: [
      {
        status: 'issued',
        title: 'AWS Certified Cloud Practitioner (CLF-C02)',
        issuer: 'Amazon Web Services · Emitida 16/dez/2026, válida até dez/2029',
        details: 'Fundamentos de nuvem AWS, modelo de responsabilidade compartilhada, arquitetura global e governança de custos.',
      },
      {
        status: 'issued',
        title: 'Oracle Cloud Infrastructure Certified AI Foundations Associate',
        issuer: 'Oracle University · Emitida set/2026, válida até set/2028',
        details: 'Fundamentos de IA, machine learning e serviços generativos na OCI.',
      },
      {
        status: 'issued',
        title: 'Oracle Cloud Infrastructure Foundations Associate 2026',
        issuer: 'Oracle University · Emitida set/2026, válida até 2028',
        details: 'Arquitetura base, redes, computação, segurança e governança em OCI.',
      },
      {
        status: 'issued',
        title: 'HCIA Cloud Services',
        issuer: 'Huawei / MCTI / Softex',
        details: 'Serviços essenciais de nuvem pública e operação multicloud.',
      },
      {
        status: 'preparing',
        title: 'AWS Certified Solutions Architect Associate',
        issuer: 'Amazon Web Services · Trilha em consolidação',
        details: 'EC2, IAM, S3, RDS, Lambda e arquitetura resiliente de alta disponibilidade.',
      },
    ],
    educationHeading: 'Formação acadêmica',
    education: [
      {
        degree: 'Pós-graduação em Cibersegurança e Proteção Digital de Negócios',
        institution: 'FIA',
        year: '2024',
      },
      {
        degree: 'Bacharelado em Sistemas de Informação',
        institution: 'Faculdade Impacta de Tecnologia',
        year: '2013',
      },
    ],
    trainingNote:
      '620h+ em trilhas técnicas aplicadas cobrindo AWS, OCI, IA, DevOps e Kubernetes.',
    trajectoryHeading: 'Progressão técnica (2013 a 2026)',
    milestones: [
      {
        year: '2013',
        intensity: 18,
        title: 'Base em Sistemas de Informação',
        description:
          'Graduação na Faculdade Impacta de Tecnologia, construindo os fundamentos de sistemas, redes e engenharia de software.',
      },
      {
        year: '2019',
        intensity: 26,
        title: 'Operações em Telecomunicações',
        description:
          'Transição para suporte e operações de infraestrutura crítica em telecom, trabalhando sob metas rígidas de disponibilidade.',
      },
      {
        year: '2022',
        intensity: 54,
        title: 'Entrada em Cloud e DevOps',
        description:
          'Primeiros bootcamps e projetos práticos em AWS, iniciando a transição estruturada para engenharia de nuvem.',
      },
      {
        year: '2023',
        intensity: 62,
        title: 'Stack completa de operação',
        description:
          'Consolidação de Kubernetes, Docker, Terraform e pipelines CI/CD automatizados em projetos práticos.',
      },
      {
        year: '2024',
        intensity: 68,
        title: 'Cibersegurança e observabilidade',
        description:
          'Pós-graduação em Cibersegurança na FIA combinada com Ansible, ELK Stack e Grafana em produção.',
      },
      {
        year: '2025',
        intensity: 76,
        title: 'Multicloud DevOps e primeiros agentes',
        description:
          'Expansão prática para Azure e GCP, combinando práticas de SRE com os primeiros fluxos em LangChain.',
      },
      {
        year: '2026',
        intensity: 100,
        title: 'sre_rag_agent v5.0.1 e certificações AWS + OCI',
        description:
          'Certificado AWS Cloud Practitioner (CLF-C02), OCI AI Foundations e OCI Foundations 2026; release v5.0.1 do sre_rag_agent no GitHub e Docker Hub com OODA + ArgoCD, MRR 1.000, Chaos em cgroups, KEDA anti-5xx e Istio STRICT mTLS.',
        highlight: true,
      },
    ],
    publicWorkHeading: 'Trabalho documentado em público',
    publicWork: [
      {
        platform: 'GitHub (Projeto Principal)',
        handle: 'magnomct/sre_rag_agent',
        href: 'https://github.com/magnomct/sre_rag_agent',
        description:
          'Plataforma SRE v5.0.1 com agente OODA, RAG híbrido (MRR 1.000), Chaos no kernel, 84/84 testes e Well-Architected 9.65/10.',
      },
      {
        platform: 'Docker Hub (Produção)',
        handle: 'carlosmagnogcs/sre-rag-api:5.0.1',
        href: 'https://hub.docker.com/r/carlosmagnogcs/sre-rag-api',
        description:
          'Imagem multi-stage CPU-only de 387 MB publicada por digest SHA-256, endurecida para PSS Restricted e verificada com 0 CVEs no Trivy.',
      },
      {
        platform: 'Medium',
        handle: '@carlosmagnocloud',
        href: 'https://medium.com/@carlosmagnocloud',
        description:
          'Artigos técnicos documentando migrações lift-and-shift na AWS, automação de IAM, Elastic Beanstalk e Terraform com Ansible.',
      },
    ],
  },
  contact: {
    heading: 'Precisa de mais confiabilidade e escala na nuvem?',
    description:
      'Disponível para posições de Cloud Engineer, SRE, DevOps ou Platform Engineer em formato remoto ou em São Paulo. Vamos conversar sobre sua infraestrutura.',
    availability:
      'Aberto a oportunidades CLT e PJ em times que valorizam infraestrutura multicloud, automação de plataforma e IA aplicada a operações.',
    rolesLine: 'Cloud Engineer · SRE · DevOps Engineer · Platform Engineer',
    primaryCta: 'Iniciar conversa no LinkedIn',
    primaryCtaHref: 'https://www.linkedin.com/in/carlosmagnogcs',
    channels: [
      {
        label: 'LinkedIn',
        value: 'linkedin.com/in/carlosmagnogcs',
        href: 'https://www.linkedin.com/in/carlosmagnogcs',
      },
      {
        label: 'Projeto Principal',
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
        label: 'Localização',
        value: 'São Paulo, Brasil',
      },
    ],
    footerNote: 'Carlos Magno Cordeiro · Cloud Engineer, SRE & DevOps',
  },
};