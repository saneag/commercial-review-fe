import { ReactNode, useEffect, useState } from 'react';

import { History, SlidersHorizontal } from 'lucide-react';

import FiltersAccordion from '@/app/components/filters/filtersAccordion';
import FiltersCardSkeleton from '@/app/components/filters/FiltersCardSkeleton';
import SearchInput from '@/app/components/SearchInput';
import { Badge } from '@/app/components/ui/badge';
import { Button } from '@/app/components/ui/button';
import { Card, CardContent, CardHeader } from '@/app/components/ui/card';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/app/components/ui/sheet';
import useHasMounted from '@/app/hooks/useHasMounted';
import { useAppDispatch } from '@/app/redux/store';
import {
  ResetFiltersType,
  SearchFilterType,
} from '@/app/types/filter/EntityFilterType';
import { FilterAccordionItemType } from '@/app/types/filter/FilterAccordionItemType';

interface FiltersCardProps {
  filterAccordionItems: FilterAccordionItemType[];
  resetFilters: ResetFiltersType;
  activeFiltersCount: number;
  filtersDisplayChildren: ReactNode;
  sortControl?: ReactNode;
  setSearchFilter: SearchFilterType;
  currentSearch: string;
  searchPlaceholder?: string;
}

export default function FiltersCard({
  resetFilters,
  activeFiltersCount,
  filterAccordionItems,
  filtersDisplayChildren,
  sortControl,
  setSearchFilter,
  currentSearch,
  searchPlaceholder,
}: FiltersCardProps) {
  const dispatch = useAppDispatch();
  const hasMounted = useHasMounted();

  const [search, setSearch] = useState('');

  const hasActiveFilters = activeFiltersCount > 0;

  // Reflect searches applied from outside the input (URL, reset).
  useEffect(() => {
    setSearch((current) =>
      current.trim() === currentSearch ? current : currentSearch
    );
  }, [currentSearch]);

  const onSearch = (value: string) => {
    dispatch(setSearchFilter(value.trim()));
  };

  const handleResetButtonClick = () => {
    dispatch(resetFilters());
  };

  const resetButton = hasActiveFilters && (
    <Button
      onClick={handleResetButtonClick}
      variant='link'
      className='flex h-fit items-center space-x-2 p-0'
    >
      <span>Reset</span>
      <History className='h-5 w-5' />
    </Button>
  );

  const searchInput = (
    <SearchInput
      search={search}
      setSearch={setSearch}
      onSearch={onSearch}
      className='shadow-md focus:ring-0 focus:ring-offset-0 focus-visible:bg-gray-100/50 focus-visible:ring-0 focus-visible:ring-offset-0'
      placeholder={searchPlaceholder || 'Search'}
    />
  );

  if (!hasMounted) {
    return <FiltersCardSkeleton />;
  }

  return (
    <>
      <div className='sticky top-5 flex w-full justify-center max-lg:hidden'>
        <Card className='w-full max-w-[350px] shadow-md'>
          <CardHeader>
            <div className='flex items-center justify-between gap-2'>
              <span className='flex items-center gap-2'>
                Filters
                {hasActiveFilters && (
                  <Badge className='px-2 py-0'>{activeFiltersCount}</Badge>
                )}
              </span>
              {resetButton}
            </div>
          </CardHeader>
          <CardContent className='space-y-3'>
            {searchInput}
            <FiltersAccordion filterAccordionItems={filterAccordionItems} />
            {filtersDisplayChildren}
          </CardContent>
        </Card>
      </div>

      <div className='lg:hidden'>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant='outline' className='w-full gap-2'>
              <SlidersHorizontal className='h-4 w-4' />
              <span>Filters & sorting</span>
              {hasActiveFilters && (
                <Badge className='px-2 py-0'>{activeFiltersCount}</Badge>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent
            side='bottom'
            className='flex max-h-[85vh] flex-col gap-0 p-0'
            aria-describedby={undefined}
          >
            <SheetHeader className='flex-row items-center gap-4 border-b p-4 pr-12'>
              <SheetTitle>Filters</SheetTitle>
              {resetButton}
            </SheetHeader>
            <div className='flex-1 space-y-4 overflow-y-auto p-4'>
              {searchInput}
              {sortControl}
              <FiltersAccordion filterAccordionItems={filterAccordionItems} />
              {filtersDisplayChildren}
            </div>
            <SheetFooter className='border-t p-4'>
              <SheetClose asChild>
                <Button className='w-full'>Show results</Button>
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
