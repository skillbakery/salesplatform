import type { ReactNode } from 'react';
import Button from './Button.tsx';

interface AlertProps {
  type?: 'success' | 'error' | 'info';
  children: ReactNode;
  onRetry?: () => void;
}

// Errors are announced immediately (role=alert); other messages politely (role=status).
function Alert({ type = 'info', children, onRetry }: AlertProps) {
  return (
    <div className={`alert alert--${type}`} role={type === 'error' ? 'alert' : 'status'}>
      <div>{children}</div>
      {onRetry && <Button onClick={onRetry}>Try again</Button>}
    </div>
  );
}

export default Alert;
