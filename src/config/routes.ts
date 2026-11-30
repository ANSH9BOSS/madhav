export const ROUTES = {
  home: "/",
  about: "/about",
  services: "/services",
  serviceDetail: "/services/:slug",
  work: "/work",
  contact: "/contact",
} as const;

export function getServicePath(slug: string): string {
  return `${ROUTES.services}/${slug}`;
}

export interface RouteDescriptor {
  readonly path: string;
  readonly label: string;
  readonly title: string;
}

export const PRIMARY_ROUTES: readonly RouteDescriptor[] = [
  { path: ROUTES.home, label: "Home", title: "Madhav Creatix" },
  { path: ROUTES.about, label: "About", title: "About" },
  { path: ROUTES.services, label: "Services", title: "Services" },
  { path: ROUTES.work, label: "Work", title: "Work" },
  { path: ROUTES.contact, label: "Contact", title: "Contact" },
] as const;
