import { AlertCircle, RotateCw } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';

interface ErrorAlertProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export function ErrorAlert({
  title = 'Something went wrong',
  message,
  onRetry
}: ErrorAlertProps) {
  return (
    <Alert variant="destructive" className="rounded-xl border-destructive/30 bg-card">
      <AlertCircle className="h-4 w-4" />
      <AlertTitle className="font-medium">{title}</AlertTitle>
      <AlertDescription className="mt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <span>{message}</span>
        {onRetry && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onRetry}
            className="rounded-full border-destructive/30 text-destructive hover:bg-destructive/10 self-start sm:self-auto"
          >
            <RotateCw className="w-3.5 h-3.5 mr-1.5" />
            Retry
          </Button>
        )}
      </AlertDescription>
    </Alert>
  );
}
