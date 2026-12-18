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
        tools: 'Terraform · Ansible · Kubernetes · EKS · KEDA · Argo CD',
        outcome:
          'Infraestrutura versionada sem drift de configuração e entregas GitOps com rollback seguro e auditável.',
        metrics: 'Zero deploy manual · Infraestrutura reproduzível',
      },
      {
        id: 'observability',
        label: 'Observabilidade',
        tools: 'OpenTelemetry · Jaeger · Prometheus · Grafana · ELK Stack',
        outcome:
          'Métricas, logs estruturados e tracing distribuído para detectar anomalias antes de impactar o usuário.',
        metrics: '12+ anos operando ambientes críticos de telecom e TI',
      },
      {
        id: 'ai-ops',
        label: 'IA Ops',
        tools: 'sre_rag_agent v5.0 · OODA Agent · pgvector · BM25 · FlashRank',
        outcome:
          'Agente SRE autônomo com RAG híbrido (< 30ms), Chaos Engineering no kernel Linux e triagem closed-loop.',
        metrics: 'Well-Architected 9.65/10 · 100% Hit Rate@K · Open Source',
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
        approach: 'Terraform e Ansible',
        solution:
          'Infraestrutura como código criando consistência entre AWS, OCI e Azure, eliminando drift de configuração e setups manuais.',
      },
      {
        id: 'deploys',
        challenge: 'Deploys manuais e arriscados',
        approach: 'CI/CD com GitOps',
        solution:
          'Pipelines com GitHub Actions, GitLab CI e Argo CD garantindo mudanças rastreáveis, revisadas e com rollback seguro.',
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
        approach: 'Agentes SRE autônomos',
        solution:
          'Automação operacional com agentes OODA, RAG híbrido e aprovações Human-in-the-Loop removendo tarefas repetitivas do plantão.',
      },
    ],
  },
  caseStudy: {
    heading: 'Agente SRE autônomo com RAG híbrido e Chaos no kernel.',
    description:
      'Meu projeto principal em código aberto (sre_rag_agent v5.0): um laboratório completo de engenharia SRE que combina triagem autônoma no ciclo OODA, busca vetorial híbrida em PostgreSQL pgvector, injeção real de falhas em cgroups Linux e governança estrita em Kubernetes.',
    repoCtaLabel: 'Ver sre_rag_agent no GitHub',
    repoHref: 'https://github.com/magnomct/sre_rag_agent',
    repoMeta: 'github.com/magnomct/sre_rag_agent · v5.0 · Well-Architected 9.65/10',
    imageAlt:
      'Representação arquitetural de nós de computação em nuvem e indexação vetorial conectados por feixes ópticos ciano sobre superfície azul-marinho.',
    steps: [
      {
        id: 'ooda',
        label: 'Agente OODA',
        title: 'Triagem autônoma com ferramentas reais e aprovação humana',
        description:
          'Ciclo fechado Observe, Orient, Decide e Act acionado via Alertmanager, com tool calling nativo (Prometheus, eventos Kubernetes, runbooks e mitigação), aprovações HITL e streaming de raciocínio via SSE e Redis Pub/Sub.',
        component: 'FastAPI · OODA Loop · Alertmanager · Redis SSE',
      },
      {
        id: 'rag',
        label: 'RAG Híbrido',
        title: 'Recuperação em 3 estágios abaixo de 30ms',
        description:
          'Busca semântica densa em PostgreSQL 15 pgvector HNSW (< 2ms) combinada com busca lexical BM25Okapi via RRF (k=60) e re-ranking neural com FlashRank Cross-Encoder sobre runbooks e postmortems.',
        component: 'pgvector HNSW · BM25Okapi · FlashRank · MiniLM',
      },
      {
        id: 'chaos',
        label: 'Chaos & SLOs',
        title: 'Injeção real de falhas no kernel Linux com trava de segurança',
        description:
          'Testes de resiliência reais em cgroups (stress-ng OOM, CFS CPU throttle e latência de rede tc netem) protegidos por Dead Man Switch obrigatório de 60s, somados ao cálculo ao vivo de SLOs e burn rate de Error Budget.',
        component: 'Linux cgroups · stress-ng · tc netem · SLO Burn Rate',
      },
      {
        id: 'secops',
        label: 'Cloud & SecOps',
        title: 'Kubernetes endurecido, tracing 3D e imagem 70% menor',
        description:
          'Deploy declarativo com Helm, Terraform, Argo CD e KEDA por SLIs, tracing OpenTelemetry + Jaeger, Pod Security Standards (Restricted), STRICT mTLS, External Secrets (Vault/AWS SM) e build multi-stage CPU-only de 387 MB.',
        component: 'Kubernetes · Helm · KEDA · OTel · PSS Restricted',
      },
    ],
    stackHeading: 'Arquitetura e stack do projeto',
    stackItems: [
      'Python 3.12, FastAPI ASGI, PostgreSQL 15 (pgvector HNSW) e Redis',
      'Kubernetes, Helm, Terraform, Argo CD e autoscaling KEDA orientado a SLIs',
      'OpenTelemetry, Jaeger, Prometheus, Alertmanager e logs JSON correlacionados',
      'PSS Restricted, NetworkPolicies zero-trust, STRICT mTLS, ESO/Vault e Trivy',
    ],
    outcomesHeading: 'Resultados e benchmarks verificados',
    outcomesItems: [
      'Avaliação Cloud Well-Architected v4.0 de 9.65/10 nos 6 pilares (9.9 em Reliability)',
      '100% Hit Rate@K, 0.925 MRR e 100% Safety Score no benchmark automatizado de RAG',
      'Redução de mais de 70% na imagem Docker com PyTorch CPU-only (387 MB comprimida)',
      '16 cenários reais de produção, 12/12 auditorias de segurança SEC-001 a SEC-008',
    ],
  },
  stack: {
    heading: 'Cinco nuvens e uma stack pronta para produção.',
    description:
      'Experiência prática em múltiplos provedores combinada com ferramentas consolidadas de orquestração, entrega contínua, observabilidade e automação com IA.',
    tabs: {
      cloud: 'Plataformas Cloud',
      devops: 'Stack DevOps & SRE',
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
          'Deploy de aplicações em OCI Compute, automação de infraestrutura e fundação sólida em serviços de nuvem e IA.',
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
        tools: ['Kubernetes', 'Docker', 'Karpenter', 'Amazon EKS', 'KEDA'],
        summary:
          'Dimensionamento elástico de clusters por carga e SLIs, imagens enxutas multi-stage e workloads resilientes em produção.',
      },
      {
        title: 'Infraestrutura como Código',
        tools: ['Terraform', 'Helm', 'Ansible'],
        summary:
          'Provisionamento declarativo multicloud, empacotamento seguro de releases e automação de configuração sem drift.',
      },
      {
        title: 'CI/CD e GitOps',
        tools: ['GitHub Actions', 'GitLab CI', 'Argo CD', 'Kustomize'],
        summary:
          'Pipelines automatizados com estado desejado em Git, reconciliação contínua, scans Trivy e rollback previsível.',
      },
      {
        title: 'Observabilidade 3D',
        tools: ['OpenTelemetry', 'Jaeger', 'Prometheus', 'Grafana', 'ELK Stack', 'Zabbix'],
        summary:
          'Métricas, tracing distribuído, logs correlacionados e painéis focados em SLOs e Error Budgets.',
      },
    ],
    aiCapabilities: [
      {
        title: 'Agente SRE OODA em produção',
        stack: 'sre_rag_agent v5.0 · Tool Calling · HITL · Redis SSE',
        description:
          'Triagem automatizada de incidentes integrada a Alertmanager, Prometheus e Kubernetes com aprovações humanas.',
      },
      {
        title: 'RAG híbrido de baixa latência',
        stack: 'pgvector HNSW · BM25Okapi · RRF · FlashRank',
        description:
          'Recuperação densa e lexical combinadas com re-ranking neural e suite automatizada de avaliação (Hit Rate@K e MRR).',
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
        title: 'sre_rag_agent v5.0 e certificações AWS + OCI',
        description:
          'Certificado AWS Cloud Practitioner (CLF-C02), OCI AI Foundations e OCI Foundations 2026; lançamento do sre_rag_agent v5.0 com agente OODA, pgvector HNSW, Chaos em cgroups, KEDA, OpenTelemetry e Argo CD.',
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
          'Agente SRE autônomo com RAG híbrido, Chaos Engineering no kernel Linux, OpenTelemetry, KEDA e compliance DevSecOps (9.65/10 Well-Architected).',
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