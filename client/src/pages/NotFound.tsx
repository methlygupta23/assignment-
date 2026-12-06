import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { HairlineGrid } from '@/components/layout/HairlineGrid';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export default function NotFound() {
  useDocumentTitle('Page not found');

  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center pt-28 pb-20 px-6">
      <HairlineGrid />
      <div className="relative z-10 max-w-lg text-center space-y-6">
        <Eyebrow className="justify-center">404</Eyebrow>
        <h1 className="font-display text-5xl lg:text-7xl tracking-tight">Page not found.</h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          The page you requested does not exist or has been moved.
        </p>
        <div className="pt-2">
          <Button
            asChild
            size="lg"
            className="bg-foreground hover:bg-foreground/90 text-background px-8 h-14 text-base rounded-full group"
          >
            <Link to="/">
              Back to home
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
