// Pure helper (no imports; testable with node --test) that builds the metadata
// fields every page should have: title, description, canonical, Open Graph, Twitter.
const SITE = "https://eb3viet.com";
const DEFAULT_IMAGE = `${SITE}/og-image.png`;

export interface PageSeo {
  title: string;
  description: string;
  /** Route path, e.g. "/salary-guide". */
  path: string;
  image?: string;
}

export function buildMetadata({ title, description, path, image = DEFAULT_IMAGE }: PageSeo) {
  const url = `${SITE}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "EB3VIET", images: [image], locale: "vi_VN", type: "website" as const },
    twitter: { card: "summary_large_image" as const, title, description, images: [image] },
    robots: { index: true, follow: true },
  };
}
