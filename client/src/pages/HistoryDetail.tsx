import { useCallback, useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { ErrorAlert } from '@/components/shared/ErrorAlert';
import { AnalysisResult } from '@/components/analyzer/AnalysisResult';
import { api, ApiClientError, type AnalysisDetailDto } from '@/lib/api';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export default function HistoryDetail() {
  useDocumentTitle('Analysis detail');
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const preloaded = (location.state as { preloaded?: AnalysisDetailDto } | null)?.preloaded;

  const [detail, setDetail] = useState<AnalysisDetailDto | null>(
    preloaded && preloaded.id === id ? preloaded : null
  );
  const [isLoading, setIsLoading] = useState<boolean>(
    !(preloaded && preloaded.id === id)
  );
  const [error, setError] = useState<string | null>(null);

  const loadDetail = useCallback(async () => {
    if (!id) {
      setError('Missing analysis identifier.');
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const res = await api.getAnalysisById(id);
      setDetail(res);
    } catch (err) {
      setError(
        err instanceof ApiClientError
          ? err.message
          : 'Unable to load this analysis.'
      );
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    if (preloaded && preloaded.id === id) {
      return;
    }
    void loadDetail();
  }, [id, loadDetail, preloaded]);

  return (
    <div className="py-28 pb-20">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 space-y-8">
        <div>
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="rounded-full -ml-3 text-muted-foreground hover:text-foreground min-h-[44px] sm:min-h-0 sm:h-10 px-4"
          >
            <Link to="/history">
              <ArrowLeft className="w-4 h-4 mr-1.5" />
              Back to history
            </Link>
          </Button>
        </div>

        {isLoading && (
          <div className="space-y-8" aria-label="Loading analysis">
            <div className="border border-foreground/10 rounded-xl bg-card p-12 space-y-4">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-5/6" />
              <Skeleton className="h-10 w-2/3" />
              <div className="pt-6">
                <Skeleton className="h-4 w-48" />
              </div>
            </div>
            <Skeleton className="h-64 w-full rounded-xl" />
          </div>
        )}

        {!isLoading && error && (
          <ErrorAlert
            title="Unable to open analysis"
            message={error}
            onRetry={() => void loadDetail()}
          />
        )}

        {!isLoading && !error && detail && <AnalysisResult data={detail} />}
      </div>
    </div>
  );
}
