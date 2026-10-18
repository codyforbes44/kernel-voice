import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string | undefined;
  description?: string | undefined;
  image?: string | undefined;
  url?: string | undefined;
  type?: 'website' | 'article' | undefined;
  keywords?: string[] | undefined;
  noIndex?: boolean | undefined;
}

/**
 * Page JSON-LD. Title, description, Open Graph and canonical tags are set per route via `pageHead()` in src/routes.
 */
const SEO = ({
  description = 'Premium AI assistant with real-time conversation',
  url = typeof window !== 'undefined' ? window.location.href : 'https://voice.3bi.io',
}: SEOProps) => {
  return (
    <Helmet>
      {/* Structured Data (JSON-LD) */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "ƷBI",
          "description": description,
          "url": url,
          "applicationCategory": "Productivity",
          "operatingSystem": "Web, iOS, Android",
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD"
          },
          "creator": {
            "@type": "Organization",
            "name": "Lovable"
          }
        })}
      </script>
    </Helmet>
  );
};

export default SEO;
