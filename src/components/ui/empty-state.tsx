import { ReactNode } from 'react';
import { LucideIcon } from 'lucide-react';
import { Button } from './button';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description?: string | undefined;
  action?: {
    label: string;
    onClick: () => void;
  };
  children?: ReactNode | undefined;
  className?: string | undefined;
}

export const EmptyState = ({
  icon: Icon,
  title,
  description,
  action,
  children,
  className = '',
}: EmptyStateProps) => {
  return (
    <div className={`flex flex-col items-center justify-center py-12 px-4 text-center ${className}`}>
      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
        <Icon className="h-8 w-8 text-muted-foreground" />
      </div>
      <h3 className="text-lg font-semibold mb-1">{title}</h3>
      {description && (
        <p className="text-sm text-muted-foreground max-w-sm mb-4">{description}</p>
      )}
      {action && (
        <Button onClick={action.onClick} className="min-h-[44px]">
          {action.label}
        </Button>
      )}
      {children}
    </div>
  );
};
