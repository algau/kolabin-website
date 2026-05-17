export interface I18nString {
  id: string;
  en: string;
}

export interface I18nText {
  id?: string;
  en?: string;
}

export interface SanityImageAsset {
  _id: string;
  url: string;
  metadata: { lqip?: string; dimensions?: { width: number; height: number } };
}

export interface SanityImage {
  asset: SanityImageAsset;
  hotspot?: { x: number; y: number };
  crop?: { top: number; bottom: number; left: number; right: number };
}

export interface SubService {
  title: I18nString;
  description: I18nString;
  icon: string;
}

export interface UseCase {
  title: I18nString;
  description: I18nString;
  outcomeMetric?: I18nString;
}

export interface Service {
  _id: string;
  slug: { current: string };
  title: I18nString;
  tagline: I18nString;
  heroImage?: SanityImage;
  subServices: SubService[];
  useCases: UseCase[];
}

export interface Metric {
  label: I18nString;
  before: I18nString;
  after: I18nString;
}

export interface CaseStudy {
  _id: string;
  slug: { current: string };
  client: string;
  title: I18nString;
  oneLineOutcome: I18nString;
  serviceLine?: { slug: { current: string }; title: I18nString };
  industry: string;
  tags: string[];
  coverImage?: SanityImage;
  publishedAt: string;
  featured: boolean;
  metrics: Metric[];
}

export interface TeamMember {
  _id: string;
  name: string;
  role: I18nString;
  bio?: I18nText;
  photo?: SanityImage;
  socials?: { platform: string; url: string }[];
}

export interface PricingTier {
  _id: string;
  name: I18nString;
  priceFrom: number;
  description: I18nString;
  includedItems: I18nString[];
  cta: I18nString;
  order: number;
  featureMatrix: { label: I18nString; included: boolean }[];
}

export interface FaqEntry {
  _id: string;
  question: I18nString;
  answer: { id?: unknown[]; en?: unknown[] };
  tags: string[];
}

export interface BlogPost {
  _id: string;
  slug: { current: string };
  title: I18nString;
  excerpt: I18nString;
  publishedAt: string;
  author?: TeamMember;
  tags: string[];
  coverImage?: SanityImage;
}

export interface SiteSettings {
  whatsappNumber?: string;
  whatsappMessageId?: string;
  whatsappMessageEn?: string;
  contactEmail?: string;
  calcomLink?: string;
  clientLogos?: { name: string; image?: SanityImage }[];
  socialLinks?: { platform: string; url: string }[];
}
