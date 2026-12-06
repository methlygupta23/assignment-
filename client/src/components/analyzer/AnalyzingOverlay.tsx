import { useEffect, useState } from 'react';
import { AnimatedNodesSvg } from '@/components/shared/AnimatedNodesSvg';
import { Eyebrow } from '@/components/shared/Eyebrow';

const STATUS_LINES = [
  'Reading your texts…',
  'Finding themes…',
  'Distilling the takeaway…'
];

export function AnalyzingOverlay() {
  const [lineIndex, setLineIndex] = useState(0);
  const [showColdStartNote, setShowColdStartNote] = useState(false);

  useEffect(() => {
    const lineTimer = setInterval(() => {
      setLineIndex((prev) => (prev + 1) % STATUS_LINES.length);
    }, 2000);

    const coldStartTimer = setTimeout(() => {
      setShowColdStartNote(true);
    }, 4000);

    return () => {
      clearInterval(lineTimer);
      clearTimeout(coldStartTimer);
    };
  }, []);

  return (
    <div className="relative border border-foreground bg-card px-8 lg:px-16 py-16 lg:py-24 text-center space-y-8">
      <div className="flex justify-center">
        <Eyebrow>Synthesizing</Eyebrow>
      </div>

      <AnimatedNodesSvg className="w-48 h-40 text-foreground mx-auto" />

      <div className="space-y-3" aria-live="polite">
        <p className="font-mono text-sm tracking-wide text-foreground">
          {STATUS_LINES[lineIndex]}
        </p>
        <p className="text-sm text-muted-foreground max-w-md mx-auto">
          Combining themes, tone, and takeaways from all ten passages into at most 100 words.
        </p>
        {showColdStartNote && (
          <p className="font-mono text-xs text-muted-foreground pt-2">
            Waking up the server, this can take up to a minute on the free tier.
          </p>
        )}
      </div>
    </div>
  );
}
