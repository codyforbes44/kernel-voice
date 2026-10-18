import { BRAND_CONTACT } from './brand-contact';

const SITE_URL = BRAND_CONTACT.appWebsite;

interface PageHeadOptions {
  title: string;
  description?: string;
  path: string;
  noIndex?: boolean;
  /** Absolute https URL of a 1200x630 share image. */
  image?: string;
  imageAlt?: string;
}

/** Builds per-route <head> tags (title, description, Open Graph, Twitter, canonical) for TanStack route `head()`. */
export function pageHead({ title, description, path, noIndex, image, imageAlt }: PageHeadOptions) {
  const fullTitle = /ƷBI/.test(title) ? title : `${title} | ƷBI`;
  const url = `${SITE_URL}${path}`;
  const meta: Array<Record<string, string>> = [
    { title: fullTitle },
    { property: "og:title", content: fullTitle },
    { name: "twitter:title", content: fullTitle },
    { property: "og:url", content: url },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: image ? "summary_large_image" : "summary" },
  ];
  if (description) {
    meta.push(
      { name: "description", content: description },
      { property: "og:description", content: description },
      { name: "twitter:description", content: description },
    );
  }
  if (image) {
    meta.push(
      { property: "og:image", content: image },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:image", content: image },
    );
    if (imageAlt) meta.push({ property: "og:image:alt", content: imageAlt }, { name: "twitter:image:alt", content: imageAlt });
  }
  if (noIndex) meta.push({ name: "robots", content: "noindex, nofollow" });
  return { meta, links: [{ rel: "canonical", href: url }] };
}
