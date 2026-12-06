import type { ReactNode } from 'react';
import { FloatingNav } from '@/components/layout/FloatingNav';
import { Footer } from '@/components/layout/Footer';

export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-x-hidden noise-overlay flex flex-col bg-background text-foreground">
      <FloatingNav />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
