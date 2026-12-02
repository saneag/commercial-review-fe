import { ReactNode } from 'react';

import {
  TIMEOUT_DISABLED_TITLE,
  useIsTimedOut,
} from '@/app/hooks/useIsTimedOut';

interface TimeoutGuardProps {
  children: ReactNode;
  className?: string;
}

// Explains why a disabled write control is unavailable; the child must disable itself.
export default function TimeoutGuard({
  children,
  className,
}: TimeoutGuardProps) {
  const { isTimedOut } = useIsTimedOut();

  return (
    <span
      className={className ?? 'inline-flex'}
      title={isTimedOut ? TIMEOUT_DISABLED_TITLE : undefined}
    >
      {children}
    </span>
  );
}
