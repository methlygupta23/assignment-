import { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { EmptyState } from '@/components/shared/EmptyState';
import { ErrorAlert } from '@/components/shared/ErrorAlert';
import { HistoryCard } from '@/components/history/HistoryCard';
import { api, ApiClientError, type PaginatedAnalysesDto } from '@/lib/api';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

const PAGE_LIMIT = 10;

export default function History() {
  useDocumentTitle('History');
  const [searchParams, setSearchParams] = useSearchParams();
  const pageParam = Math.max(1, Number(searchParams.get('page') || '1') || 1);

  const [data, setData] = useState<PaginatedAnalysesDto | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadPage = useCallback(async (page: number) => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await api.listAnalyses(page, PAGE_LIMIT);
      setData(res);
    } catch (err) {
      setError(
        err instanceof ApiClientError
          ? err.message
          : 'Unable to load analysis history.'
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadPage(pageParam);
  }, [loadPage, pageParam]);

  const goToPage = (nextPage: number) => {
    setSearchParams({ page: String(nextPage) });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="py-28 pb-20">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-foreground/10 pb-8">
          <div className="space-y-4">
            <Eyebrow>Archive</Eyebrow>
            <h1 className="font-display text-4xl lg:text-6xl tracking-tight">
              Past analyses.
            </h1>
          </div>
          <Button
            asChild
            size="sm"
            className="bg-foreground hover:bg-foreground/90 text-background rounded-full min-h-[44px] sm:min-h-0 sm:h-10 px-6 self-start sm:self-auto group"
          >
            <Link to="/analyze">
              New analysis
              <ArrowRight className="w-4 h-4 ml-1.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>

        {isLoading && (
          <div className="space-y-4" aria-label="Loading history">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="bg-card border border-foreground/10 rounded-xl p-6 space-y-4"
              >
                <div className="flex justify-between">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-5 w-24 rounded-full" />
                </div>
                <Skeleton className="h-7 w-full" />
                <Skeleton className="h-7 w-3/4" />
              </div>
            ))}
          </div>
        )}

        {!isLoading && error && (
          <ErrorAlert
            title="Could not load history"
            message={error}
            onRetry={() => void loadPage(pageParam)}
          />
        )}

        {!isLoading && !error && data && data.items.length === 0 && (
          <EmptyState
            title="No analyses yet"
            description="Submit ten passages between 150 and 250 words to generate your first combined synthesis."
            ctaLabel="Start analyzing"
            ctaTo="/analyze"
          />
        )}

        {!isLoading && !error && data && data.items.length > 0 && (
          <>
            <div className="space-y-4">
              {data.items.map((item) => (
                <HistoryCard key={item.id} item={item} />
              ))}
            </div>

            <div className="pt-6 border-t border-foreground/10 flex flex-wrap items-center justify-between gap-4">
              <span className="font-mono text-xs text-muted-foreground">
                Page {data.page} of {data.totalPages} · {data.total}{' '}
                {data.total === 1 ? 'analysis' : 'analyses'}
              </span>

              <div className="flex items-center gap-3">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={data.page <= 1}
                  onClick={() => goToPage(data.page - 1)}
                  className="rounded-full border-foreground/20 hover:bg-foreground/5 min-h-[44px] sm:min-h-0 sm:h-10 px-4"
                >
                  <ArrowLeft className="w-3.5 h-3.5 mr-1.5" />
                  Previous
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={data.page >= data.totalPages}
                  onClick={() => goToPage(data.page + 1)}
                  className="rounded-full border-foreground/20 hover:bg-foreground/5 min-h-[44px] sm:min-h-0 sm:h-10 px-4"
                >
                  Next
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                </Button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
