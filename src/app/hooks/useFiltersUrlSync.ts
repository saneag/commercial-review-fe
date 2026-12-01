import { useEffect, useLayoutEffect, useRef, useState } from 'react';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

interface UseFiltersUrlSyncOptions<T> {
  filters: T;
  keys: string[];
  serialize: (filters: T) => URLSearchParams;
  parse: (params: URLSearchParams) => T;
  applyFilters: (filters: T) => void;
}

// Keeps the filter store and the URL query string in sync in both directions.
export default function useFiltersUrlSync<T>({
  filters,
  keys,
  serialize,
  parse,
  applyFilters,
}: UseFiltersUrlSyncOptions<T>) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isReady, setIsReady] = useState(false);

  const filtersRef = useRef(filters);
  filtersRef.current = filters;

  // URL -> store: runs on load and on back/forward navigation.
  useIsomorphicLayoutEffect(() => {
    const fromUrl = parse(new URLSearchParams(searchParams.toString()));

    if (
      serialize(fromUrl).toString() !== serialize(filtersRef.current).toString()
    ) {
      applyFilters(fromUrl);
    }

    setIsReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  // store -> URL: only reacts to filter changes, so back/forward can't be overwritten.
  useEffect(() => {
    if (!isReady) return;

    const params = new URLSearchParams(searchParams.toString());
    keys.forEach((key) => params.delete(key));
    serialize(filters).forEach((value, key) => params.set(key, value));

    if (params.toString() === searchParams.toString()) return;

    // Changing filters returns to the first page.
    params.delete('pageIndex');

    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters, isReady]);
}
