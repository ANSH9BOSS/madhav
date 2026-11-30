export const SITE_CONFIG = {
  name: "Madhav Creatix",
  tagline: "The Digital Growth Studio",
  fullTitle: "Madhav Creatix — The Digital Growth Studio",
  description:
    "Content production, video shooting, and social media growth studio in Motihari, Bihar.",
  ogImage: "/images/logo.png",
  locale: "en_IN",
} as const;

export function formatDocumentTitle(pageTitle?: string): string {
  if (!pageTitle || pageTitle === SITE_CONFIG.name) {
    return SITE_CONFIG.fullTitle;
  }
  return `${pageTitle} — ${SITE_CONFIG.name}`;
}
