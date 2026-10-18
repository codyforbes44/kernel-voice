import { cn } from '@/lib/utils';

const sizeMap = {
  sm: 'h-6 w-6 sm:h-7 sm:w-7',
  md: 'h-8 w-8',
  lg: 'h-16 w-16',
  xl: 'h-20 w-20',
} as const;

interface BrandLogoProps {
  size?: keyof typeof sizeMap | undefined;
  animate?: boolean | undefined;
  className?: string | undefined;
}

export const BrandLogo = ({ size = 'md', animate = true, className }: BrandLogoProps) => {
  return (
    <div className={cn('relative rounded-xl overflow-hidden', sizeMap[size], className)}>
      {/* Rotating conic gradient */}
      <div
        className={cn('absolute inset-0 rounded-xl', animate && 'animate-logo-spin')}
        style={{
          background: 'conic-gradient(from 0deg, hsl(var(--primary)), hsl(var(--border)), hsl(var(--primary)))',
          willChange: animate ? 'transform' : undefined,
        }}
      />
      {/* Inner background inset (creates border effect) */}
      <div className="absolute inset-[1px] rounded-[10px] bg-background" />
      {/* Inner shimmer glow */}
      <div
        className={cn('absolute inset-[2px] rounded-[9px] opacity-60', animate && 'animate-shimmer-drift')}
        style={{
          background: 'radial-gradient(circle at 50% 50%, hsl(var(--primary) / 0.2), transparent 60%)',
          backgroundSize: '200% 200%',
        }}
      />
    </div>
  );
};
