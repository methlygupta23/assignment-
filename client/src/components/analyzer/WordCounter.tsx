import { AlertCircle, Check, CircleDashed } from 'lucide-react';
import { cn } from '@/lib/utils';

interface WordCounterProps {
  count: number;
  min?: number;
  max?: number;
}

export function WordCounter({ count, min = 150, max = 250 }: WordCounterProps) {
  const isUnder = count < min;
  const isOver = count > max;
  const isValid = !isUnder && !isOver;

  const statusText = isUnder
    ? `${min - count} more ${min - count === 1 ? 'word' : 'words'} needed`
    : isOver
      ? `${count - max} ${count - max === 1 ? 'word' : 'words'} over`
      : 'Ready';

  return (
    <div
      aria-live="polite"
      className={cn(
        'inline-flex items-center gap-2 font-mono text-xs',
        isUnder && 'text-muted-foreground',
        isValid && 'text-foreground',
        isOver && 'text-destructive'
      )}
    >
      {isUnder && <CircleDashed className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
      {isValid && <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
      {isOver && <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
      <span>
        {count} / {min}–{max}
      </span>
      <span className="sr-only"> — </span>
      <span className="hidden sm:inline text-[11px] opacity-85">({statusText})</span>
    </div>
  );
}
