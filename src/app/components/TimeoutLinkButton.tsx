import { ReactNode } from 'react';

import Link from 'next/link';

import TimeoutGuard from '@/app/components/TimeoutGuard';
import { Button } from '@/app/components/ui/button';
import { useIsTimedOut } from '@/app/hooks/useIsTimedOut';

interface TimeoutLinkButtonProps {
  href: string;
  className?: string;
  children: ReactNode;
}

// Link-styled button for write flows; renders a disabled button during a timeout.
export default function TimeoutLinkButton({
  href,
  className,
  children,
}: TimeoutLinkButtonProps) {
  const { isTimedOut } = useIsTimedOut();

  if (isTimedOut) {
    return (
      <TimeoutGuard>
        <Button className={className} disabled>
          {children}
        </Button>
      </TimeoutGuard>
    );
  }

  return (
    <Link href={href}>
      <Button className={className}>{children}</Button>
    </Link>
  );
}
