'use client';

import BusinessesList from '@/app/components/businessesList/BusinessesList';
import FiltersCard from '@/app/components/filters';
import FiltersDisplay from '@/app/components/filters/FiltersDisplay';
import SortDropdown from '@/app/components/SortDropdown';
import { businessSortOptions } from '@/app/constants/sortDropdownOptions';
import useBusinessFilterAccordionItemsList from '@/app/hooks/useBusinessFilterAccordionItemsList';
import useBusinessFiltersDisplayList from '@/app/hooks/useBusinessFiltersDisplayList';
import useFiltersUrlSync from '@/app/hooks/useFiltersUrlSync';
import {
  resetBusinessFilters,
  setBusinessFilters,
  setBusinessSearchFilter,
  setBusinessSortFilter,
} from '@/app/redux/features/slices/businessFilterSlice';
import { useAppDispatch, useAppSelector } from '@/app/redux/store';
import { DisplayFilterType } from '@/app/types/filter/EntityFilterType';
import { FilterAccordionItemType } from '@/app/types/filter/FilterAccordionItemType';
import {
  BUSINESS_FILTER_KEYS,
  parseBusinessFilters,
  serializeBusinessFilters,
} from '@/app/utils/filterUrl';

export default function Businesses() {
  const dispatch = useAppDispatch();
  const filter = useAppSelector((state) => state.businessFilter);

  useFiltersUrlSync({
    filters: filter,
    keys: BUSINESS_FILTER_KEYS,
    serialize: serializeBusinessFilters,
    parse: parseBusinessFilters,
    applyFilters: (filters) => dispatch(setBusinessFilters(filters)),
  });
  const filterAccordionItems: FilterAccordionItemType[] =
    useBusinessFilterAccordionItemsList();

  const businessFiltersDisplay: DisplayFilterType[] =
    useBusinessFiltersDisplayList();

  return (
    <div className='my-5 flex flex-col gap-10 lg:flex-row'>
      <div className='w-full lg:w-4/12'>
        <FiltersCard
          filtersDisplayChildren={
            <FiltersDisplay filters={businessFiltersDisplay} />
          }
          resetFilters={resetBusinessFilters}
          activeFiltersCount={
            businessFiltersDisplay
              .flatMap((filter) => filter.filterValues)
              .filter((value) => value.label !== 'All').length
          }
          sortControl={
            <SortDropdown
              sortBy={filter.sort.sortBy}
              sortDirection={filter.sort.sortDirection}
              sortOptions={businessSortOptions}
              setSortFilter={setBusinessSortFilter}
            />
          }
          filterAccordionItems={filterAccordionItems}
          setSearchFilter={setBusinessSearchFilter}
          currentSearch={filter.search}
          searchPlaceholder='Search businesses'
        />
      </div>
      <div className='w-full flex-1'>
        <BusinessesList showAddBusinessButton />
      </div>
    </div>
  );
}
