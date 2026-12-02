import { Button } from '@/app/components/ui/button';
import { ResponseType } from '@/app/types/ResponseType';

interface SimplePaginationProps {
  data: Pick<
    ResponseType<unknown>,
    'currentPage' | 'totalPages' | 'hasNext' | 'hasPrevious'
  >;
  onPageChange: (page: number) => void;
}

export default function SimplePagination({
  data,
  onPageChange,
}: SimplePaginationProps) {
  if (data.totalPages <= 1) return null;

  return (
    <div className='flex items-center justify-center gap-3'>
      <Button
        variant='outline'
        disabled={!data.hasPrevious}
        onClick={() => onPageChange(data.currentPage - 1)}
      >
        Previous
      </Button>
      <span className='text-sm text-gray-500'>
        {data.currentPage} of {data.totalPages}
      </span>
      <Button
        variant='outline'
        disabled={!data.hasNext}
        onClick={() => onPageChange(data.currentPage + 1)}
      >
        Next
      </Button>
    </div>
  );
}
