import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { EmptyNodesSvg } from '@/components/shared/AnimatedNodesSvg';

interface EmptyStateProps {
  title: string;
  description: string;
  ctaLabel?: string;
  ctaTo?: string;
  onCtaClick?: () => void;
}

export function EmptyState({
  title,
  description,
  ctaLabel,
  ctaTo,
  onCtaClick
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-20 px-6 border border-foreground/10 rounded-xl bg-card">
      <EmptyNodesSvg className="w-44 h-36 text-foreground mb-6" />
      <h2 className="font-display text-3xl tracking-tight mb-2">{title}</h2>
      <p className="text-muted-foreground max-w-md mb-8 leading-relaxed">{description}</p>
      {ctaLabel && ctaTo && (
        <Button
          asChild
          size="lg"
          className="bg-foreground hover:bg-foreground/90 text-background px-8 h-12 text-base rounded-full group"
        >
          <Link to={ctaTo}>
            {ctaLabel}
            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
      )}
      {ctaLabel && !ctaTo && onCtaClick && (
        <Button
          size="lg"
          onClick={onCtaClick}
          className="bg-foreground hover:bg-foreground/90 text-background px-8 h-12 text-base rounded-full group"
        >
          {ctaLabel}
          <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
        </Button>
      )}
    </div>
  );
}
