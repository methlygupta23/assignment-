import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { WordCounter } from '@/components/analyzer/WordCounter';
import { countWords } from '@/lib/wordCount';
import { cn } from '@/lib/utils';

interface TextInputCardProps {
  index: number;
  value: string;
  onChange: (index: number, value: string) => void;
  onBlur: (index: number) => void;
  touched: boolean;
  submitAttempted: boolean;
  serverError?: string;
  textareaRef?: (el: HTMLTextAreaElement | null) => void;
}

export function TextInputCard({
  index,
  value,
  onChange,
  onBlur,
  touched,
  submitAttempted,
  serverError,
  textareaRef
}: TextInputCardProps) {
  const numLabel = String(index + 1).padStart(2, '0');
  const words = countWords(value);
  const isUnder = words < 150;
  const isOver = words > 250;
  const isValid = !isUnder && !isOver;

  const clientValidationMessage = isUnder
    ? `Text ${numLabel} needs ${150 - words} more ${150 - words === 1 ? 'word' : 'words'} to reach 150.`
    : isOver
      ? `Text ${numLabel} is ${words - 250} ${words - 250 === 1 ? 'word' : 'words'} over the 250-word limit.`
      : null;

  const errorMessage = serverError || ((touched || submitAttempted) && !isValid ? clientValidationMessage : null);
  const showError = Boolean(errorMessage);
  const inputId = `text-input-${index}`;
  const errorId = `text-error-${index}`;

  return (
    <div
      className={cn(
        'bg-card border rounded-xl p-6 space-y-4 transition-colors',
        showError ? 'border-destructive/50' : 'border-foreground/10'
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <span className="font-mono text-sm text-muted-foreground">{numLabel}</span>
          <Label htmlFor={inputId} className="text-sm font-medium">
            Passage {numLabel}
          </Label>
        </div>
        <WordCounter count={words} />
      </div>

      <Textarea
        ref={textareaRef}
        id={inputId}
        value={value}
        onChange={(e) => onChange(index, e.target.value)}
        onBlur={() => onBlur(index)}
        placeholder="Write or paste between 150 and 250 words…"
        aria-invalid={showError}
        aria-describedby={showError ? errorId : undefined}
        className="min-h-48 resize-y leading-relaxed"
      />

      {showError && (
        <p id={errorId} role="alert" className="text-xs text-destructive font-medium">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
