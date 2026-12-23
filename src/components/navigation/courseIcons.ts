import {
  BrainCircuit,
  ChartNoAxesCombined,
  Cloud,
  Code2,
  FileCode2,
  Megaphone,
  Network,
  Palette,
  PenTool,
  Smartphone,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { EXTENDED_COURSE_ICON_MAP } from "@/data/courses-extended";

export const COURSE_ICON_MAP: Record<string, LucideIcon> = {
  "web-development": Code2,
  "artificial-intelligence": BrainCircuit,
  "digital-marketing": Megaphone,
  "web-designing": Palette,
  "machine-learning": Network,
  "data-analytics": ChartNoAxesCombined,
  "mobile-app-development": Smartphone,
  "php-development": FileCode2,
  "graphic-designing": PenTool,
  "cloud-computing": Cloud,
  devops: Workflow,
  ...EXTENDED_COURSE_ICON_MAP,
};

export function getCourseIcon(slug: string, fallback: LucideIcon = Code2): LucideIcon {
  return COURSE_ICON_MAP[slug] ?? fallback;
}
