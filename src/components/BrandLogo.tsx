import { cn } from '@/lib/utils';

const sizeMap = {
  sm: { box: 'h-6 w-6 sm:h-7 sm:w-7', ring: 'inset-[2px]', core: 'h-1.5 w-1.5' },
  md: { box: 'h-8 w-8', ring: 'inset-[2px]', core: 'h-2 w-2' },
  lg: { box: 'h-16 w-16', ring: 'inset-[3px]', core: 'h-3.5 w-3.5' },
  xl: { box: 'h-20 w-20', ring: 'inset-[3px]', core: 'h-4 w-4' },
} as const;

interface BrandLogoProps {
  size?: keyof typeof sizeMap | undefined;
  animate?: boolean | undefined;
  className?: string | undefined;
}

export const BrandLogo = ({ size = 'md', animate = true, className }: BrandLogoProps) => {
  const s = sizeMap[size];
  return (
    <div className={cn('relative rounded-xl overflow-hidden shrink-0', s.box, className)} aria-hidden="true">
      {/* Rotating conic ring — teal to bright teal only, so it never fades into the background */}
      <div
        className={cn('absolute -inset-1/4 motion-reduce:animate-none', animate && 'animate-logo-spin')}
        style={{
          background:
            'conic-gradient(from 0deg, hsl(var(--primary)), hsl(var(--primary-glow)), hsl(var(--primary) / 0.55), hsl(var(--primary-glow)), hsl(var(--primary)))',
          willChange: animate ? 'transform' : undefined,
        }}
      />
      {/* Inner fill (creates the ring) */}
      <div className={cn('absolute rounded-[9px] bg-background', s.ring)} />
      {/* Inner glow */}
      <div
        className="absolute inset-[3px] rounded-[8px]"
        style={{ background: 'radial-gradient(circle at 50% 50%, hsl(var(--primary) / 0.45), transparent 70%)' }}
      />
      {/* Solid core so the logo reads at any moment */}
      <div
        className={cn('absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary', s.core)}
        style={{ boxShadow: '0 0 6px hsl(var(--primary) / 0.7)' }}
      />
    </div>
  );
};
