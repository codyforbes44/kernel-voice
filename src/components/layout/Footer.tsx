import { Link } from '@/lib/router-compat';
import { BrandLogo } from '@/components/BrandLogo';
import { BRAND_CONTACT } from '@/lib/brand-contact';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="border-t border-border bg-background py-6"
      role="contentinfo"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            to="/"
            className="flex items-center gap-2 group focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring rounded-md"
            aria-label="ƷBI home"
          >
            <BrandLogo size="sm" animate={false} />
            <span className="font-semibold text-sm tracking-tight">ƷBI</span>
            <span className="text-xs text-muted-foreground hidden sm:inline">
              © {currentYear}
            </span>
          </Link>

          <nav aria-label="Legal" className="flex items-center gap-4 sm:gap-6">
            <Link
              to="/privacy"
              className="text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Privacy
            </Link>
            <Link
              to="/terms"
              className="text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Terms
            </Link>
          </nav>
        </div>

        <div className="mt-4 flex flex-col gap-3 border-t border-border pt-4 text-xs text-muted-foreground sm:flex-row sm:items-start sm:justify-between">
          <div>
            <a href={BRAND_CONTACT.website} className="inline-flex min-h-12 items-center hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring">
              Part of {BRAND_CONTACT.name}
            </a>
            <p>Local AI resources · {BRAND_CONTACT.location}</p>
            <p className="mt-1">Serving {BRAND_CONTACT.serviceArea}</p>
          </div>
          <address className="flex flex-wrap items-center gap-x-5 gap-y-1 not-italic">
            <a href={BRAND_CONTACT.supportHref} className="inline-flex min-h-12 items-center hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring">{BRAND_CONTACT.supportEmail}</a>
            <a href={BRAND_CONTACT.telHref} className="inline-flex min-h-12 items-center hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring">Call {BRAND_CONTACT.phone}</a>
            <a href={BRAND_CONTACT.smsHref} className="inline-flex min-h-12 items-center hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring">Text us</a>
          </address>
        </div>

        <p className="sm:hidden text-center text-xs text-muted-foreground mt-3">
          © {currentYear} ƷBI
        </p>
      </div>
    </footer>
  );
};
