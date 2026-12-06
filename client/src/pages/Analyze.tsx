import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Eraser, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { ErrorAlert } from '@/components/shared/ErrorAlert';
import { TextInputCard } from '@/components/analyzer/TextInputCard';
import { AnalyzingOverlay } from '@/components/analyzer/AnalyzingOverlay';
import { api, ApiClientError } from '@/lib/api';
import { countWords } from '@/lib/wordCount';
import { SAMPLE_TEXTS } from '@/lib/sampleTexts';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

const DRAFT_STORAGE_KEY = 'lexicon_draft_texts';
const EMPTY_TEXTS = (): string[] => Array.from({ length: 10 }, () => '');

function loadInitialDrafts(): string[] {
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) {
      return EMPTY_TEXTS();
    }
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed) && parsed.length === 10 && parsed.every((v) => typeof v === 'string')) {
      return parsed;
    }
    return EMPTY_TEXTS();
  } catch {
    return EMPTY_TEXTS();
  }
}

export default function Analyze() {
  useDocumentTitle('New analysis');
  const navigate = useNavigate();

  const [texts, setTexts] = useState<string[]>(loadInitialDrafts);
  const [touched, setTouched] = useState<boolean[]>(() => Array(10).fill(false));
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [serverFieldErrors, setServerFieldErrors] = useState<Record<number, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const textareaRefs = useRef<Array<HTMLTextAreaElement | null>>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(texts));
      } catch {
        // Ignore storage quota errors
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [texts]);

  const wordCounts = texts.map((t) => countWords(t));
  const validFlags = wordCounts.map((wc) => wc >= 150 && wc <= 250);
  const readyCount = validFlags.filter(Boolean).length;
  const allValid = readyCount === 10;
  const hasAnyContent = texts.some((t) => t.trim().length > 0);

  const handleTextChange = (index: number, value: string) => {
    setTexts((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
    if (serverFieldErrors[index]) {
      setServerFieldErrors((prev) => {
        const next = { ...prev };
        delete next[index];
        return next;
      });
    }
  };

  const handleBlur = (index: number) => {
    setTouched((prev) => {
      if (prev[index]) {
        return prev;
      }
      const next = [...prev];
      next[index] = true;
      return next;
    });
  };

  const focusInvalidField = (idx: number) => {
    const el = textareaRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.focus();
    }
  };

  const handleFillSample = () => {
    setTexts([...SAMPLE_TEXTS]);
    setTouched(Array(10).fill(true));
    setServerFieldErrors({});
    setSubmitError(null);
    toast.success('Filled all 10 passages with sample texts');
  };

  const handleClearAll = () => {
    setTexts(EMPTY_TEXTS());
    setTouched(Array(10).fill(false));
    setSubmitAttempted(false);
    setServerFieldErrors({});
    setSubmitError(null);
    try {
      localStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // ignore
    }
    toast.success('Cleared all 10 passages');
  };

  const runSubmit = async () => {
    setSubmitAttempted(true);
    setSubmitError(null);
    setServerFieldErrors({});

    const firstInvalid = validFlags.findIndex((ok) => !ok);
    if (firstInvalid !== -1) {
      focusInvalidField(firstInvalid);
      return;
    }

    setIsSubmitting(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    try {
      const result = await api.createAnalysis(texts);
      try {
        localStorage.removeItem(DRAFT_STORAGE_KEY);
      } catch {
        // ignore
      }
      if (result.cached) {
        toast.info('Loaded previously cached analysis for identical texts');
      } else {
        toast.success('Analysis complete');
      }
      navigate(`/history/${result.id}`, { state: { preloaded: result } });
    } catch (err) {
      if (err instanceof ApiClientError) {
        if (err.status === 400 && err.details && err.details.length > 0) {
          const fieldMap: Record<number, string> = {};
          let firstIdx: number | null = null;
          for (const d of err.details) {
            if (typeof d.index === 'number') {
              fieldMap[d.index] = d.message;
              if (firstIdx === null) {
                firstIdx = d.index;
              }
            }
          }
          setServerFieldErrors(fieldMap);
          setSubmitError(err.message);
          if (firstIdx !== null) {
            setTimeout(() => focusInvalidField(firstIdx!), 50);
          }
        } else {
          setSubmitError(err.message);
          toast.error(err.message);
        }
      } else {
        const msg = 'Unexpected error while analyzing your texts.';
        setSubmitError(msg);
        toast.error(msg);
      }
      setIsSubmitting(false);
    }
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    void runSubmit();
  };

  return (
    <div className="py-28 pb-20">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 space-y-10">
        <div className="space-y-4">
          <Eyebrow>New analysis</Eyebrow>
          <h1 className="font-display text-4xl lg:text-6xl tracking-tight">
            Ten texts.{' '}
            <span className="text-muted-foreground">One analysis.</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
            Provide ten passages between 150 and 250 words each. Drafts save automatically in your
            browser.
          </p>
        </div>

        {isSubmitting ? (
          <AnalyzingOverlay />
        ) : (
          <form onSubmit={handleFormSubmit} className="space-y-8" noValidate>
            <div className="sticky top-20 z-30 bg-background/85 backdrop-blur-xl border-y border-foreground/10 py-3 sm:py-4 -mx-6 px-6 lg:-mx-12 lg:px-12">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4">
                <div className="flex items-center gap-4">
                  <span className="font-mono text-sm text-foreground" aria-live="polite">
                    {readyCount} of 10 ready
                  </span>
                  <Progress value={readyCount * 10} className="h-1.5 w-36 sm:w-56" />
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleFillSample}
                    className="rounded-full border-foreground/20 hover:bg-foreground/5 min-h-[44px] sm:min-h-0 sm:h-10 px-4 text-xs sm:text-sm"
                  >
                    <Sparkles className="w-3.5 h-3.5 mr-1.5" />
                    Fill with sample text
                  </Button>

                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={!hasAnyContent}
                        className="rounded-full border-foreground/20 hover:bg-foreground/5 min-h-[44px] sm:min-h-0 sm:h-10 px-4 text-xs sm:text-sm"
                      >
                        <Eraser className="w-3.5 h-3.5 mr-1.5" />
                        Clear all
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Clear all ten passages?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This removes all current text and clears your saved local draft.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel className="rounded-full">Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={handleClearAll}
                          className="rounded-full bg-foreground text-background hover:bg-foreground/90"
                        >
                          Clear all
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>

                  {allValid ? (
                    <Button
                      type="submit"
                      size="sm"
                      className="bg-foreground hover:bg-foreground/90 text-background rounded-full min-h-[44px] sm:min-h-0 sm:h-10 px-6 text-sm group"
                    >
                      Analyze
                      <ArrowRight className="w-4 h-4 ml-1.5 transition-transform group-hover:translate-x-1" />
                    </Button>
                  ) : (
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <span tabIndex={0} className="inline-flex">
                          <Button
                            type="submit"
                            size="sm"
                            disabled
                            className="bg-foreground text-background rounded-full min-h-[44px] sm:min-h-0 sm:h-10 px-6 text-sm"
                          >
                            Analyze
                            <ArrowRight className="w-4 h-4 ml-1.5" />
                          </Button>
                        </span>
                      </TooltipTrigger>
                      <TooltipContent>
                        All 10 texts must be 150–250 words to analyze ({10 - readyCount} remaining).
                      </TooltipContent>
                    </Tooltip>
                  )}
                </div>
              </div>

              {!allValid && (
                <p className="mt-2 font-mono text-xs text-muted-foreground">
                  Complete all 10 passages (150–250 words each) to unlock analysis.
                </p>
              )}
            </div>

            {submitError && (
              <ErrorAlert
                title="Analysis failed"
                message={submitError}
                onRetry={() => void runSubmit()}
              />
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {texts.map((text, idx) => (
                <TextInputCard
                  key={idx}
                  index={idx}
                  value={text}
                  onChange={handleTextChange}
                  onBlur={handleBlur}
                  touched={touched[idx]}
                  submitAttempted={submitAttempted}
                  serverError={serverFieldErrors[idx]}
                  textareaRef={(el) => {
                    textareaRefs.current[idx] = el;
                  }}
                />
              ))}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
