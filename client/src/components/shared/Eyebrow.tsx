import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface EyebrowProps {
  children: ReactNode;
  className?: string;
}

export function Eyebrow({ children, className }: EyebrowProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-3 text-sm font-mono text-muted-foreground',
        className
      )}
    >
      <span className="w-8 h-px bg-foreground/30" />
      {children}
    </span>
  );
}
