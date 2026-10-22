import type { ReactNode } from 'react';

interface RequestStateProps {
  isLoading: boolean;
  error: Error | null;
  onRetry?: () => void;
  loadingText: string;
  children: ReactNode;
}

// Renders the right thing for each stage of a request's lifecycle.
function RequestState({ isLoading, error, onRetry, loadingText, children }: RequestStateProps) {
  if (isLoading) {
    return (
      <p className="loading" role="status">
        <span className="spinner" aria-hidden="true" /> {loadingText}
      </p>
    );
  }
  if (error) {
    return (
      <div className="alert alert--error" role="alert">
        <p>{error.message}</p>
        {onRetry && <button type="button" onClick={onRetry}>Try again</button>}
      </div>
    );
  }
  return <>{children}</>;
}

export default RequestState;
