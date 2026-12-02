import { useEffect, useState } from 'react';

import { useAppSelector } from '@/app/redux/store';

export const TIMEOUT_DISABLED_TITLE =
  "You can't do this while your account is in timeout";

// Browsers clamp setTimeout delays above 2^31-1 ms.
const MAX_TIMER_MS = 2_147_483_647;

export function useIsTimedOut() {
  const timeout = useAppSelector((state) => state.user.timeout);
  const [now, setNow] = useState(() => Date.now());

  const until = timeout?.until ?? null;
  const untilMs = until ? new Date(until).getTime() : null;

  useEffect(() => {
    if (untilMs === null) return;

    const delay = untilMs - Date.now();
    if (delay <= 0) {
      setNow(Date.now());
      return;
    }

    const id = setTimeout(
      () => setNow(Date.now()),
      Math.min(delay + 50, MAX_TIMER_MS)
    );

    return () => clearTimeout(id);
  }, [untilMs, now]);

  const isTimedOut = !!timeout && (untilMs === null || untilMs > now);

  return {
    isTimedOut,
    until: isTimedOut ? until : null,
    reason: isTimedOut ? timeout?.reason ?? '' : '',
  };
}
