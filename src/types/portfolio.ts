export type Locale = 'fa' | 'en';

export interface LocalizedText {
  fa: string;
  en: string;
}

export interface LocalizedList {
  fa: string[];
  en: string[];
}

export type SkillLevel = 'familiar' | 'learning' | 'practical' | 'demonstrated';

export interface SkillItem {
  id: string;
  name: LocalizedText;
  level: SkillLevel;
  summary: LocalizedText;
  evidence?: LocalizedText;
  published: boolean;
}

export interface SkillCategory {
  id: 'frontend' | 'backend' | 'databases' | 'tools';
  title: LocalizedText;
  subtitle: LocalizedText;
  items: SkillItem[];
}

export interface NetworkingTopic {
  id: string;
  name: LocalizedText;
  track: 'Network+' | 'CCNA' | 'Network+ & CCNA';
  level: SkillLevel;
  summary: LocalizedText;
  concepts: LocalizedList;
  published: boolean;
}

export type ProjectCategory =
  | 'Frontend'
  | 'Backend'
  | 'Full-Stack'
  | 'Networking'
  | 'Database'
  | 'Other';

export type ProjectStatus = 'Completed' | 'In Progress' | 'Academic Practice';

export interface ProjectItem {
  slug: string;
  title: LocalizedText;
  category: ProjectCategory;
  categories: ProjectCategory[];
  status: ProjectStatus;
  summary: LocalizedText;
  problemSolved: LocalizedText;
  stack: string[];
  features: LocalizedList;
  contribution: LocalizedText;
  collaborative: boolean;
  githubUrl?: string;
  liveUrl?: string;
  screenshotUrl?: string;
  screenshotAlt?: LocalizedText;
  seoTitle: LocalizedText;
  seoDescription: LocalizedText;
  yearOrTerm: LocalizedText;
}

export interface TimelineEntry {
  id: string;
  order: string;
  kind: 'education' | 'practice' | 'future';
  title: LocalizedText;
  institution: LocalizedText;
  unitOrField: LocalizedText;
  statusLabel: LocalizedText;
  description: LocalizedText;
  highlights: LocalizedList;
  externalUrl?: string;
  externalUrlLabel?: LocalizedText;
}

export type CertificateCategory =
  | 'academic'
  | 'entrance-exam'
  | 'training'
  | 'achievement';

export type DocumentVerificationState = 'verified' | 'reported-pending';

export interface CertificateItem {
  id: string;
  title: LocalizedText;
  category: CertificateCategory;
  issuer: LocalizedText;
  issueInfo: LocalizedText;
  verificationState: DocumentVerificationState;
  imageUrl: string;
  downloadUrl?: string;
  alt: LocalizedText;
  description: LocalizedText;
  redactionNote: LocalizedText;
}

export interface ServiceItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  supportedBy: LocalizedText;
}

export interface SiteConfig {
  /**
   * Production origin used strictly for canonical URLs, hreflang alternates,
   * Open Graph URLs, and sitemap.xml. Update before deploying to GitHub Pages.
   */
  productionUrl: string;
  identity: {
    name: LocalizedText;
    headline: LocalizedText;
    shortBio: LocalizedText;
    detailedBio: LocalizedList;
    location: LocalizedText;
    availability: LocalizedText;
    portraitUrl: string;
    portraitAlt: LocalizedText;
    workspacePhotoUrl: string;
    workspacePhotoAlt: LocalizedText;
  };
  academicAchievement: {
    examName: LocalizedText;
    yearLabel: LocalizedText;
    rankDisplay: LocalizedText;
    statement: LocalizedText;
    statusNote: LocalizedText;
    certificateId: string;
  };
  contact: {
    email: string;
    githubUrl: string | null;
    githubHandlePlaceholder: LocalizedText;
    linkedinUrl: string | null;
    linkedinPlaceholder: LocalizedText;
    phoneOrMessaging: string | null;
    phonePlaceholder: LocalizedText;
  };
  services: ServiceItem[];
}
