export const SHORT_DOMAIN = "arject.co";

export const APP_HOSTNAMES = new Set([
  "app.arject.co",
  "preview.arject.co",
  "localhost:8888",
  "localhost",
]);

export const APP_DOMAIN =
  process.env.NEXT_PUBLIC_VERCEL_ENV === "production"
    ? "https://app.arject.co"
    : process.env.NEXT_PUBLIC_VERCEL_ENV === "preview"
      ? "https://preview.arject.co"
      : "http://localhost:8888";

export const APP_DOMAIN_WITH_NGROK =
  process.env.NEXT_PUBLIC_VERCEL_ENV === "production"
    ? "https://app.arject.co"
    : process.env.NEXT_PUBLIC_VERCEL_ENV === "preview"
      ? process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "https://preview.arject.co"
      : process.env.NEXT_PUBLIC_NGROK_URL || "http://localhost:8888";

export const API_HOSTNAMES = new Set([
  "api.arject.co",
  "api-staging.arject.co",
  `api.${SHORT_DOMAIN}`,
  "api.localhost:8888",
  "api.localhost",
]);

export const API_DOMAIN =
  process.env.NEXT_PUBLIC_VERCEL_ENV === "production"
    ? "https://api.arject.co"
    : process.env.NEXT_PUBLIC_VERCEL_ENV === "preview"
      ? "https://api-staging.arject.co"
      : "http://api.localhost:8888";

export const ADMIN_HOSTNAMES = new Set([
  "admin.arject.co",
  "admin.localhost:8888",
  "admin.localhost",
]);

export const PARTNERS_HOSTNAMES = new Set([
  "partners.arject.co",
  "partners-staging.arject.co",
  "partners.localhost:8888",
  "partners.localhost",
]);

export const PARTNERS_DOMAIN =
  process.env.NEXT_PUBLIC_VERCEL_ENV === "production"
    ? "https://partners.arject.co"
    : process.env.NEXT_PUBLIC_VERCEL_ENV === "preview"
      ? "https://partners-staging.arject.co"
      : "http://partners.localhost:8888";

export const PARTNERS_DOMAIN_WITH_NGROK =
  process.env.NEXT_PUBLIC_VERCEL_ENV === "production"
    ? "https://partners.arject.co"
    : process.env.NEXT_PUBLIC_VERCEL_ENV === "preview"
      ? "https://partners-staging.arject.co"
      : process.env.NEXT_PUBLIC_NGROK_URL || "http://partners.localhost:8888";

export const DUB_LOGO = "https://assets.arject.co/logo.png";
export const DUB_LOGO_SQUARE = "https://assets.arject.co/logo-square.png";
export const DUB_QR_LOGO = "https://assets.arject.co/logo.png";
export const DUB_WORDMARK = "https://assets.arject.co/wordmark.png";
export const DUB_THUMBNAIL = "https://assets.arject.co/thumbnail.jpg";

export const DUB_WORKSPACE_ID = "cl7pj5kq4006835rbjlt2ofka";
export const ACME_WORKSPACE_ID = "clrei1gld0002vs9mzn93p8ik";
export const ACME_PROGRAM_ID = "prog_CYCu7IMAapjkRpTnr8F1azjN";
export const LEGAL_WORKSPACE_ID = "clrflia0j0000vs7sqfhz9c7q";
export const LEGAL_USER_ID = "clqei1lgc0000vsnzi01pbf47";

export const R2_URL = process.env.STORAGE_BASE_URL || "https://dubassets.com";

// Network program (TODO: Update this)
export const NETWORK_WORKSPACE_ID = "ws_1KRHGNRSY2YZQZD96H5S85VX6";
export const NETWORK_PROGRAM_ID = "prog_1KRHH2Y9XZJTJDSCD7B5NXECG";
export const NETWORK_PROGRAM_SLUG = "network";
export const NETWORK_PROGRAM_DEFAULT_GROUP_ID = "grp_1KRHH2YV0GH8AN57T1S9W9CBE";
export const NETWORK_PROGRAM_DEFAULT_SALE_REWARD_ID =
  "rw_1KRHH2YVWP5TVHC30CZE5JVK7";
export const NETWORK_USER_ID = "cl7p1s07k000687rbuhpwqkqa";
