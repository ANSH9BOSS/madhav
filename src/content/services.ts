import { SERVICE_MEDIA, type MediaAsset } from "@/assets/media";

export interface ServiceOffering {
  readonly index: string;
  readonly slug: string;
  readonly title: string;
  readonly summary: string;
  readonly deliverables: readonly string[];
  readonly media: MediaAsset;
}

export const SERVICES: readonly ServiceOffering[] = [
  {
    index: "01",
    slug: "content-creation",
    title: "Content Creation",
    summary:
      "Reels, posts, and stories scripted, shot, and edited around clear audience and business goals on a consistent publishing schedule.",
    deliverables: ["Reels", "Carousels", "Stills"],
    media: SERVICE_MEDIA.contentCreation,
  },
  {
    index: "02",
    slug: "video-production",
    title: "Video Production",
    summary:
      "On-location filming, clean dialogue audio, sound design, color grading, and motion typography built for YouTube and vertical video.",
    deliverables: ["On-location 4K", "Audio & sound design", "Color grading & editing"],
    media: SERVICE_MEDIA.videoProduction,
  },
  {
    index: "03",
    slug: "social-media-management",
    title: "Social Media Management",
    summary:
      "Day-to-day Instagram and channel operations, publishing schedules, and consistent audience engagement.",
    deliverables: ["Daily account operations", "Publishing schedule", "Monthly reporting"],
    media: SERVICE_MEDIA.socialMediaManagement,
  },
  {
    index: "04",
    slug: "brand-growth",
    title: "Brand Growth & Organic Reach",
    summary:
      "Organic reach and positioning campaigns tailored to each business category, local market, and buyer audience.",
    deliverables: ["Organic reach strategy", "Local positioning", "Retention & hook review"],
    media: SERVICE_MEDIA.brandGrowth,
  },
  {
    index: "05",
    slug: "custom-growth-package",
    title: "Custom Growth Package",
    summary:
      "Tailored production and growth scope aligned to your business goals, budget, and timeline from the first consultation.",
    deliverables: ["Custom shoot cadence", "Dedicated deliverables", "Aligned timeline & budget"],
    media: SERVICE_MEDIA.customGrowthPackage,
  },
] as const;

export function getServiceBySlug(slug: string | undefined): ServiceOffering | undefined {
  if (!slug) return undefined;
  return SERVICES.find((service) => service.slug === slug);
}
