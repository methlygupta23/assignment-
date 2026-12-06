import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { toast } from 'sonner';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Eyebrow } from '@/components/shared/Eyebrow';
import type { AnalysisDetailDto } from '@/lib/api';

interface AnalysisResultProps {
  data: AnalysisDetailDto;
}

export function AnalysisResult({ data }: AnalysisResultProps) {
  const [copied, setCopied] = useState(false);

  const formattedDate = new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short'
  }).format(new Date(data.createdAt));

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(data.analysis);
      setCopied(true);
      toast.success('Analysis copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Could not copy to clipboard');
    }
  };

  return (
    <div className="space-y-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Eyebrow>Analysis</Eyebrow>
          {data.cached && (
            <Badge variant="secondary" className="font-mono text-xs rounded-full">
              Cached result
            </Badge>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleCopy}
            className="rounded-full border-foreground/20 hover:bg-foreground/5 min-h-[44px] sm:min-h-0 sm:h-9 px-4"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 mr-1.5" />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 mr-1.5" />
                Copy
              </>
            )}
          </Button>
          <Button
            asChild
            variant="outline"
            size="sm"
            className="rounded-full border-foreground/20 hover:bg-foreground/5 min-h-[44px] sm:min-h-0 sm:h-9 px-4"
          >
            <Link to="/history">History</Link>
          </Button>
          <Button
            asChild
            size="sm"
            className="bg-foreground hover:bg-foreground/90 text-background rounded-full min-h-[44px] sm:min-h-0 sm:h-9 px-5 group"
          >
            <Link to="/analyze">
              New analysis
              <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </div>

      <article className="relative border border-foreground bg-card px-8 lg:px-16 py-12 lg:py-20">
        <blockquote className="font-display text-3xl lg:text-5xl leading-[1.12] tracking-tight text-foreground">
          {data.analysis}
        </blockquote>

        <div className="mt-10 pt-6 border-t border-foreground/10 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-muted-foreground">
          <span>{formattedDate}</span>
          <span>{data.wordCount} words</span>
          <span>{data.model}</span>
        </div>
      </article>

      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-foreground/10 pb-4">
          <h2 className="font-display text-2xl lg:text-3xl tracking-tight">
            Submitted texts
          </h2>
          <span className="font-mono text-xs text-muted-foreground">10 passages</span>
        </div>

        <Accordion type="multiple" className="border border-foreground/10 rounded-xl bg-card px-6">
          {data.texts.map((item) => {
            const num = String(item.position).padStart(2, '0');
            return (
              <AccordionItem
                key={item.position}
                value={`text-${item.position}`}
                className="border-foreground/10"
              >
                <AccordionTrigger className="hover:no-underline py-5">
                  <div className="flex items-center justify-between w-full pr-4 text-left gap-4">
                    <div className="flex items-center gap-4 min-w-0">
                      <span className="font-mono text-sm text-muted-foreground shrink-0">
                        {num}
                      </span>
                      <span className="text-sm text-foreground/85 truncate">
                        {item.content.slice(0, 90)}…
                      </span>
                    </div>
                    <span className="font-mono text-xs text-muted-foreground shrink-0">
                      {item.wordCount} words
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground leading-relaxed pb-6">
                  {item.content}
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </section>
    </div>
  );
}
