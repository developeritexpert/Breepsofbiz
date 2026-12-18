import {
  AppWindow,
  AudioLines,
  Blocks,
  Bot,
  BotMessageSquare,
  CloudCog,
  CloudUpload,
  Database,
  FilePenLine,
  FileText,
  Funnel,
  Layers,
  LayoutDashboard,
  Mail,
  Megaphone,
  Monitor,
  Network,
  Plug,
  PlugZap,
  RefreshCw,
  Search,
  Server,
  Share2,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Target,
  Users,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export const SERVICE_ICON_MAP: Record<string, LucideIcon> = {
  // 01. AI Solutions & Business Automation
  "ai-workflow-automation": Workflow,
  "custom-ai-chatbot-development": Bot,
  "ai-agent-development": BotMessageSquare,
  "ai-voice-assistant-development": AudioLines,
  "business-knowledge-assistants-rag": Database,
  "ai-powered-lead-management": Users,
  "ai-document-processing": FileText,
  "generative-ai-application-development": Sparkles,

  // 02. Website & Application Development
  "business-website-development": Monitor,
  "ecommerce-website-development": ShoppingCart,
  "custom-web-application-development": AppWindow,
  "saas-platform-development": Layers,
  "mobile-application-development": Smartphone,
  "website-redesign-modernization": RefreshCw,
  "api-third-party-integration": Plug,
  "cms-website-development": LayoutDashboard,

  // 03. Cloud, Software & Integration
  "cloud-application-development": CloudCog,
  "cloud-migration-services": CloudUpload,
  "business-software-development": Blocks,
  "crm-erp-integration": Network,
  "api-development-integration": PlugZap,
  "database-design-management": Database,
  "website-hosting-deployment": Server,
  "software-maintenance-support": Wrench,

  // 04. Digital Marketing & Online Growth
  "search-engine-optimization": Search,
  "social-media-marketing": Share2,
  "paid-advertising-management": Megaphone,
  "content-marketing": FilePenLine,
  "email-marketing-automation": Mail,
  "conversion-rate-optimization": Target,
  "marketing-funnel-development": Funnel,
};

export function getServiceIcon(slug: string, fallback: LucideIcon = Layers): LucideIcon {
  return SERVICE_ICON_MAP[slug] ?? fallback;
}

