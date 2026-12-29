export type Lang = 'pt-BR' | 'en';

export interface HeroDomainLayer {
  id: string;
  label: string;
  tools: string;
  outcome: string;
  metrics: string;
}

export interface ProblemSolution {
  id: string;
  challenge: string;
  approach: string;
  solution: string;
}

export interface ProjectStep {
  id: string;
  label: string;
  title: string;
  description: string;
  component: string;
}

export interface CloudPlatform {
  name: string;
  scope: string;
  description: string;
  highlight?: string;
}

export interface DevOpsCategory {
  title: string;
  tools: string[];
  summary: string;
}

export interface AIOperationCapability {
  title: string;
  stack: string;
  description: string;
}

export interface Certification {
  status: 'issued' | 'preparing';
  title: string;
  issuer: string;
  details: string;
}

export interface AcademicBackground {
  degree: string;
  institution: string;
  year: string;
}

export interface CareerMilestone {
  year: string;
  intensity: number;
  title: string;
  description: string;
  highlight?: boolean;
}

export interface PublicWorkItem {
  platform: string;
  handle: string;
  href: string;
  description: string;
}

export interface ContactChannel {
  label: string;
  value: string;
  href?: string;
}

export interface PortfolioContent {
  nav: {
    brand: string;
    skipToContent: string;
    links: { href: string; label: string }[];
    contactLabel: string;
  };
  hero: {
    headline: string;
    intro: string;
    primaryCta: string;
    primaryCtaHref: string;
    stageLabel: string;
    layers: HeroDomainLayer[];
  };
  impact: {
    heading: string;
    summary: string;
    highlights: string[];
    items: ProblemSolution[];
  };
  caseStudy: {
    heading: string;
    description: string;
    repoCtaLabel: string;
    repoHref: string;
    repoMeta: string;
    dockerHubLabel: string;
    dockerHubHref: string;
    imageAlt: string;
    steps: ProjectStep[];
    stackHeading: string;
    stackItems: string[];
    outcomesHeading: string;
    outcomesItems: string[];
  };
  stack: {
    heading: string;
    description: string;
    tabs: {
      cloud: string;
      devops: string;
      devsecops: string;
      ai: string;
    };
    cloudPlatforms: CloudPlatform[];
    devopsStack: DevOpsCategory[];
    devsecopsStack: AIOperationCapability[];
    aiCapabilities: AIOperationCapability[];
  };
  credentials: {
    heading: string;
    description: string;
    tableHeaders: {
      credential: string;
      issuer: string;
      status: string;
    };
    statusLabels: {
      issued: string;
      preparing: string;
    };
    certifications: Certification[];
    educationHeading: string;
    education: AcademicBackground[];
    trainingNote: string;
    trajectoryHeading: string;
    milestones: CareerMilestone[];
    publicWorkHeading: string;
    publicWork: PublicWorkItem[];
  };
  contact: {
    heading: string;
    description: string;
    availability: string;
    rolesLine: string;
    primaryCta: string;
    primaryCtaHref: string;
    channels: ContactChannel[];
    footerNote: string;
  };
}