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

const SEO = ({ 
  title = 'ƷBI', 
  description = 'Premium AI assistant with real-time conversation', 
  image = '/og-home.png',
  url = typeof window !== 'undefined' ? window.location.href : '',
  type = 'website',
  keywords = ['AI voice assistant', 'voice AI', 'conversational AI'],
  noIndex = false 
}: SEOProps) => {
  const fullTitle = title === 'ƷBI' ? title : `${title} | ƷBI`;
  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://voice.3bi.io';
  const fullImageUrl = image.startsWith('http') ? image : `${origin}${image}`;

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords.length > 0 && <meta name="keywords" content={keywords.join(', ')} />}
      <link rel="canonical" href={url} />
      {noIndex && <meta name="robots" content="noindex, nofollow" />}

      {/* Open Graph Tags */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={fullImageUrl} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="ƷBI" />

      {/* Twitter Card Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={fullImageUrl} />
      <meta name="twitter:site" content="@Lovable" />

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
