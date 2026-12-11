// Cities we file in, services we offer, and the ?city= / ?service= presets the CTAs use.

export const CITY_OPTIONS = ["Detroit", "New York City", "Boston", "Other"] as const;
export type City = (typeof CITY_OPTIONS)[number];

export const SERVICE_OPTIONS = [
  "Benchmarking filing",
  "Utility bill audit",
  "Both",
  "Not sure",
] as const;
export type Service = (typeof SERVICE_OPTIONS)[number];

/** URL slugs (and the full labels, slugified) accepted in ?city=. */
const CITY_SLUGS: Record<string, City> = {
  detroit: "Detroit",
  nyc: "New York City",
  "new-york": "New York City",
  "new-york-city": "New York City",
  boston: "Boston",
  other: "Other",
};

/** URL slugs (and the full labels, slugified) accepted in ?service=. */
const SERVICE_SLUGS: Record<string, Service> = {
  benchmarking: "Benchmarking filing",
  "benchmarking-filing": "Benchmarking filing",
  audit: "Utility bill audit",
  "bill-audit": "Utility bill audit",
  "utility-bill-audit": "Utility bill audit",
  both: "Both",
  "not-sure": "Not sure",
};

const slug = (v: unknown) =>
  typeof v === "string"
    ? v
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")
    : "";

export const parseCity = (v: unknown): City | undefined => CITY_SLUGS[slug(v)];
export const parseService = (v: unknown): Service | undefined => SERVICE_SLUGS[slug(v)];

/** Services menu (header dropdown and footer). */
export const SERVICES_NAV = [
  { to: "/detroit-benchmarking-guide", label: "Detroit Benchmarking" },
  { to: "/nyc-local-law-84-benchmarking", label: "New York City – Local Law 84" },
  { to: "/boston-berdo-reporting", label: "Boston – BERDO Reporting" },
  { to: "/utility-bill-audit", label: "Utility Bill Audit" },
] as const;
