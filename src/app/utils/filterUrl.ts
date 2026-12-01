import { CategoryFilterEnum } from '@/app/types/enums/CategoryFilterEnum';
import { RatingFilterEnum } from '@/app/types/enums/RatingFilterEnum';
import {
  BusinessFilterType,
  ReviewFilterType,
} from '@/app/types/filter/EntityFilterType';
import { SortDirectionEnum } from '@/app/types/SortType';

const DEFAULT_SORT_BY = 0;
const DEFAULT_SORT_DIRECTION = SortDirectionEnum.Descending;

export const BUSINESS_FILTER_KEYS = [
  'rating',
  'category',
  'search',
  'sortBy',
  'sortDirection',
];

export const REVIEW_FILTER_KEYS = [
  'rating',
  'search',
  'sortBy',
  'sortDirection',
];

const parseNumberList = (value: string | null) =>
  (value ?? '')
    .split(',')
    .map((item) => Number(item))
    .filter((item) => Number.isInteger(item) && item > 0);

const parseNumber = (value: string | null, fallback: number) => {
  const parsed = Number(value);
  return value !== null && Number.isInteger(parsed) && parsed >= 0
    ? parsed
    : fallback;
};

const serializeSort = (
  params: URLSearchParams,
  sort: { sortBy: number; sortDirection?: SortDirectionEnum }
) => {
  if (sort.sortBy !== DEFAULT_SORT_BY) {
    params.set('sortBy', String(sort.sortBy));
  }

  if (
    sort.sortDirection !== undefined &&
    sort.sortDirection !== DEFAULT_SORT_DIRECTION
  ) {
    params.set('sortDirection', String(sort.sortDirection));
  }
};

const parseSort = (params: URLSearchParams) => ({
  sortBy: parseNumber(params.get('sortBy'), DEFAULT_SORT_BY),
  sortDirection: parseNumber(
    params.get('sortDirection'),
    DEFAULT_SORT_DIRECTION
  ) as SortDirectionEnum,
});

export const serializeBusinessFilters = (filters: BusinessFilterType) => {
  const params = new URLSearchParams();

  if (filters.rating !== RatingFilterEnum.ALL) {
    params.set('rating', String(filters.rating));
  }

  const categories = filters.category.filter(
    (category) => category !== CategoryFilterEnum.ALL
  );
  if (categories.length > 0) {
    params.set('category', categories.join(','));
  }

  if (filters.search) {
    params.set('search', filters.search);
  }

  serializeSort(params, filters.sort);

  return params;
};

export const parseBusinessFilters = (
  params: URLSearchParams
): BusinessFilterType => {
  const categories = parseNumberList(params.get('category'));

  return {
    rating: parseNumber(params.get('rating'), RatingFilterEnum.ALL),
    category: categories.length > 0 ? categories : [CategoryFilterEnum.ALL],
    search: params.get('search') ?? '',
    sort: parseSort(params),
  };
};

export const serializeReviewFilters = (filters: ReviewFilterType) => {
  const params = new URLSearchParams();

  const ratings = filters.rating.filter(
    (rating) => rating !== RatingFilterEnum.ALL
  );
  if (ratings.length > 0) {
    params.set('rating', ratings.join(','));
  }

  if (filters.search) {
    params.set('search', filters.search);
  }

  serializeSort(params, filters.sort);

  return params;
};

export const parseReviewFilters = (
  params: URLSearchParams
): ReviewFilterType => {
  const ratings = parseNumberList(params.get('rating'));

  return {
    rating: ratings.length > 0 ? ratings : [RatingFilterEnum.ALL],
    search: params.get('search') ?? '',
    sort: parseSort(params),
  };
};
