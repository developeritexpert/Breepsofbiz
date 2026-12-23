export type ServiceCategoryId = "ai" | "web" | "cloud" | "marketing";

export type ServiceHeroVisualVariant =
  | "ai-workflow"
  | "ai-chat"
  | "ai-agent"
  | "ai-voice"
  | "ai-rag"
  | "web-platform"
  | "web-commerce"
  | "web-mobile"
  | "cloud-infra"
  | "cloud-integration"
  | "marketing-seo"
  | "marketing-growth";

export interface ServiceCapability {
  title: string;
  description: string;
}

export interface ServiceFeatureBenefit {
  feature: string;
  benefit: string;
  outcomeMetric: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceIndustryUseCase {
  industry: string;
  useCase: string;
}

export interface ServiceFaqItem {
  q: string;
  a: string;
}

export interface ServiceDetailData {
  id: string;
  title: string;
  slug: string;
  category: ServiceCategoryId;
  categoryName: string;
  categorySlug: string;
  shortDescription: string;
  heroHeading: string;
  heroDescription: string;
  heroVisual: ServiceHeroVisualVariant;
  heroHighlights: readonly [string, string, string];
  introduction: {
    whatItIs: string;
    problemSolved: string;
    whyBusinessesNeedIt: string;
    howBreepHelps: string;
  };
  capabilities: ServiceCapability[];
  featuresBenefits: ServiceFeatureBenefit[];
  technologies: string[];
  process: ServiceProcessStep[];
  industries: ServiceIndustryUseCase[];
  relatedServices: string[];
  faqs: ServiceFaqItem[];
  cta: {
    heading: string;
    description: string;
    buttonLabel: string;
  };
  seoTitle: string;
  seoDescription: string;
}

export interface ServiceCategoryMeta {
  id: ServiceCategoryId;
  num: string;
  anchorId: string;
  legacyHashIds: string[];
  name: string;
  shortTitle: string;
  shortDescription: string;
}
