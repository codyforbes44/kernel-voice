const SITE_URL = "https://voice.3bi.io";

interface PageHeadOptions {
  title: string;
  description?: string;
  path: string;
  noIndex?: boolean;
}

/** Builds per-route <head> tags (title, description, Open Graph, Twitter, canonical) for TanStack route `head()`. */
export function pageHead({ title, description, path, noIndex }: PageHeadOptions) {
  const fullTitle = /ƷBI/.test(title) ? title : `${title} | ƷBI`;
  const url = `${SITE_URL}${path}`;
  const meta: Array<Record<string, string>> = [
    { title: fullTitle },
    { property: "og:title", content: fullTitle },
    { name: "twitter:title", content: fullTitle },
    { property: "og:url", content: url },
  ];
  if (description) {
    meta.push(
      { name: "description", content: description },
      { property: "og:description", content: description },
      { name: "twitter:description", content: description },
    );
  }
  if (noIndex) meta.push({ name: "robots", content: "noindex, nofollow" });
  return { meta, links: [{ rel: "canonical", href: url }] };
}
