import { AnimatedNodesSvg } from '@/components/shared/AnimatedNodesSvg';

export function LoadingScreen({ label = 'Checking session…' }: { label?: string }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-6">
      <AnimatedNodesSvg className="w-36 h-28 text-foreground mb-4" />
      <p className="font-mono text-xs text-muted-foreground tracking-wide">{label}</p>
    </div>
  );
}
