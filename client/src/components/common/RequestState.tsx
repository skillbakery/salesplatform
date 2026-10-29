import type { ReactNode } from 'react';
import { Alert, Spinner } from '../ui/index.ts';

interface RequestStateProps {
  isLoading: boolean;
  error: Error | null;
  onRetry?: () => void;
  loadingText: string;
  children: ReactNode;
}

// Renders the right thing for each stage of a request's lifecycle - now built from the UI kit.
function RequestState({ isLoading, error, onRetry, loadingText, children }: RequestStateProps) {
  if (isLoading) return <Spinner label={loadingText} />;
  if (error) {
    return (
      <Alert type="error" onRetry={onRetry}>
        {error.message}
      </Alert>
    );
  }
  return <>{children}</>;
}

export default RequestState;
