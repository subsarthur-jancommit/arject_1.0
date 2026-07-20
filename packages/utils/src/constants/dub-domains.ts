import { DUB_WORKSPACE_ID, SHORT_DOMAIN } from "./main";

export const DUB_DOMAINS = [
  {
    id: "arject_domain_id_123",
    slug: "arject.co",
    verified: true,
    primary: true,
    archived: false,
    placeholder: "https://arject.co/help/article/dub-links",
    allowedHostnames: [],
    description: "The default domain for all new accounts.",
    projectId: DUB_WORKSPACE_ID,
  },
];

export const DUB_DOMAINS_ARRAY = DUB_DOMAINS.map((domain) => domain.slug);

export const DUB_DEMO_LINKS = [
  {
    id: "arject_demo_link_123",
    domain: "arject.co",
    key: "try",
    dashboardId: "dash_Rqy6tVEO5Ib4iVFvmYYTK4kO",
  },
];
