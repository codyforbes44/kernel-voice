import { Link, useLocation, useNavigate } from '@/lib/router-compat';
import { BrandLogo } from '@/components/BrandLogo';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { UserMenu } from './UserMenu';
import { GlobalCommandPalette } from './GlobalCommandPalette';
import { BRAND_CONTACT } from '@/lib/brand-contact';
import { Mail } from 'lucide-react';

const NAV_LINKS = [
  { to: '/assistant', label: 'Assistant' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/voice-assistant-guide', label: 'Guide' },
  { to: '/faq', label: 'FAQ' },
] as const;

export const Header = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogoClick = (e: React.MouseEvent) => {
    if (location.pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <a href="#main-content" className="skip-to-content">Skip to content</a>
      <div className="container mx-auto px-3 sm:px-6 lg:px-8">
        <div className="relative flex h-14 sm:h-16 items-center justify-between gap-2">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center space-x-2 group focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring rounded-md"
            onClick={handleLogoClick}
            aria-label="ƷBI home"
          >
            <BrandLogo size="sm" />
            <span className="font-display font-semibold text-base sm:text-lg tracking-tight hidden sm:inline-block">Voice by 3ʙɪ</span>
          </Link>

          {/* Primary nav (desktop) */}
          <nav aria-label="Primary" className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-1">
            {NAV_LINKS.map((item) => {
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={`px-3 py-1.5 rounded-md text-sm transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring ${
                    active ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-1 sm:gap-2">
            <Button asChild variant="ghost" size="icon" className="min-h-12 min-w-12">
              <a href={BRAND_CONTACT.supportHref} aria-label="Email 3BI support" title="Email 3BI support">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
            {/* Command palette: pill on desktop, icon on mobile */}
            <div className="hidden sm:block">
              <GlobalCommandPalette triggerVariant="pill" />
            </div>
            <div className="sm:hidden">
              <GlobalCommandPalette triggerVariant="icon" />
            </div>

            {user ? (
              <UserMenu user={user} />
            ) : (
              <>
              <Button
                onClick={() => navigate('/auth')}
                variant="ghost"
                size="sm"
                className="hidden sm:inline-flex text-muted-foreground hover:text-foreground"
              >
                Sign in
              </Button>
              <Button
                onClick={() => navigate('/auth')}
                variant="default"
                size="sm"
                className="min-h-[44px] md:min-h-0"
              >
                Get started
              </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
