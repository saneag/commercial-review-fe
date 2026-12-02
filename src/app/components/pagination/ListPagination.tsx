import { useEffect } from 'react';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import EndPage from '@/app/components/pagination/EndPage';
import FirstPage from '@/app/components/pagination/FirstPage';
import MiddlePages from '@/app/components/pagination/MiddlePages';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from '@/app/components/ui/pagination';
import { setPage } from '@/app/redux/features/slices/paginationSlice';
import { useAppDispatch, useAppSelector } from '@/app/redux/store';

interface ListPagination {
  totalPages: number;
  hasPreviousPage?: boolean;
  hasNextPage?: boolean;
}

export default function ListPagination({
  totalPages,
  hasNextPage,
  hasPreviousPage,
}: ListPagination) {
  const dispatch = useAppDispatch();
  const page = useAppSelector((state) => state.pagination);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const params = new URLSearchParams(searchParams.toString());
    if (page.pageIndex === 1) {
      params.delete('pageIndex');
    } else {
      params.set('pageIndex', String(page.pageIndex));
    }

    if (params.toString() === searchParams.toString()) return;

    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
    // Only react to page changes; URL changes are synced into the store by the pages.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page.pageIndex]);

  const handleNextPage = () => {
    if (totalPages === page.pageIndex || !hasNextPage) return;
    dispatch(
      setPage({
        pageIndex: page.pageIndex + 1,
        pageSize: page.pageSize,
      })
    );
  };

  const handlePreviousPage = () => {
    if (page.pageIndex === 0 || !hasPreviousPage) return;
    dispatch(
      setPage({
        pageIndex: page.pageIndex - 1,
        pageSize: page.pageSize,
      })
    );
  };

  return (
    <Pagination className='mt-10'>
      <PaginationContent className='rounded-xl bg-gray-200 p-2'>
        <PaginationItem
          className={`${!hasPreviousPage && 'pointer-events-none text-gray-400'}`}
        >
          <PaginationPrevious
            className='cursor-pointer select-none'
            onClick={handlePreviousPage}
          />
        </PaginationItem>
        <FirstPage />
        <MiddlePages totalPages={totalPages} />
        <EndPage totalPages={totalPages} />
        <PaginationItem
          className={`${!hasNextPage && 'pointer-events-none text-gray-400'}`}
        >
          <PaginationNext
            className='cursor-pointer select-none'
            onClick={handleNextPage}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
