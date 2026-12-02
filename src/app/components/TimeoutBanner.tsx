'use client';

import { format } from 'date-fns';
import { Clock } from 'lucide-react';

import { useIsTimedOut } from '@/app/hooks/useIsTimedOut';

export default function TimeoutBanner() {
  const { isTimedOut, until, reason } = useIsTimedOut();

  if (!isTimedOut) return null;

  const untilText = until
    ? ` until ${format(new Date(until), 'dd.MM.yyyy HH:mm')}`
    : '';

  return (
    <div
      role='alert'
      className='flex items-start gap-2 bg-amber-100 px-5 py-3 text-sm text-amber-900'
    >
      <Clock size={18} className='mt-0.5 shrink-0' />
      <p>
        Your account is in timeout{untilText}: {reason}. You can browse but not
        post or edit.
      </p>
    </div>
  );
}
