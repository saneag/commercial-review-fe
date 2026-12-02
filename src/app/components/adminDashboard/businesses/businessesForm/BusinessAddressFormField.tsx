import { KeyboardEvent, useEffect, useMemo, useRef, useState } from 'react';
import { useFormContext } from 'react-hook-form';

import { debounce } from 'lodash';
import { Loader2, MapPin, PencilLine } from 'lucide-react';

import BusinessAddressTooltip from '@/app/components/adminDashboard/businesses/businessesForm/BusinessAddressTooltip';
import RequiredFieldStar from '@/app/components/RequiredFieldStar';
import { Button } from '@/app/components/ui/button';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/app/components/ui/form';
import { Input } from '@/app/components/ui/input';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/app/components/ui/tooltip';
import { useLazySearchAddressesQuery } from '@/app/redux/features/geocodingApi/geocodingApi';
import { BusinessAddressInputEnum } from '@/app/types/enums/BusinessAddressInputEnum';
import { AddressSuggestionType } from '@/app/types/geocoding/AddressSuggestionType';

const MIN_QUERY_LENGTH = 3;
const SEARCH_DELAY_MS = 400;

interface BusinessAddressFormFieldProps {
  businessAddressInputType: BusinessAddressInputEnum;
  handleInputTypeChange: (type: BusinessAddressInputEnum) => void;
  setIsLoading: (isLoading: boolean) => void;
  isLoading: boolean;
}

export default function BusinessAddressFormField({
  handleInputTypeChange,
  businessAddressInputType,
  setIsLoading,
  isLoading,
}: BusinessAddressFormFieldProps) {
  const form = useFormContext();
  const [searchAddresses] = useLazySearchAddressesQuery();

  const [suggestions, setSuggestions] = useState<AddressSuggestionType[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const latestRequest = useRef(0);

  const coordinatesError = form.formState.errors.address as
    | { latitude?: unknown }
    | undefined;
  const needsSelection =
    Boolean(form.watch('address.street')) &&
    !form.watch('address.latitude') &&
    Boolean(coordinatesError?.latitude);

  const runSearch = useMemo(
    () =>
      debounce(async (text: string) => {
        const requestId = ++latestRequest.current;

        try {
          const results = await searchAddresses(text, true).unwrap();
          if (requestId !== latestRequest.current) return;

          setSuggestions(results);
          setHasSearched(true);
          setActiveIndex(-1);
          setIsOpen(true);
        } catch {
          if (requestId !== latestRequest.current) return;

          setSuggestions([]);
          setIsOpen(false);
        } finally {
          if (requestId === latestRequest.current) setIsLoading(false);
        }
      }, SEARCH_DELAY_MS),
    [searchAddresses, setIsLoading]
  );

  useEffect(() => () => runSearch.cancel(), [runSearch]);

  const handleInputChange = (text: string, onChange: (v: string) => void) => {
    onChange(text);
    // A typed address needs a fresh pick, otherwise it would keep the old coordinates.
    form.setValue('address.latitude', '');
    form.setValue('address.longitude', '');

    if (text.trim().length < MIN_QUERY_LENGTH) {
      latestRequest.current++;
      runSearch.cancel();
      setSuggestions([]);
      setHasSearched(false);
      setIsOpen(false);
      setIsLoading(false);

      return;
    }

    setIsLoading(true);
    runSearch(text.trim());
  };

  const selectSuggestion = (suggestion: AddressSuggestionType) => {
    form.setValue(
      'address',
      {
        street: suggestion.label,
        latitude: String(suggestion.latitude),
        longitude: String(suggestion.longitude),
      },
      { shouldValidate: true }
    );
    setSuggestions([]);
    setHasSearched(false);
    setIsOpen(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen || suggestions.length === 0) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % suggestions.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((index) => (index <= 0 ? suggestions.length : index) - 1);
    } else if (event.key === 'Enter' && activeIndex >= 0) {
      event.preventDefault();
      selectSuggestion(suggestions[activeIndex]);
    } else if (event.key === 'Escape') {
      setIsOpen(false);
    }
  };

  return (
    <FormField
      name='address.street'
      control={form.control}
      render={({ field }) => (
        <FormItem className='relative'>
          <FormLabel
            htmlFor='street'
            className='flex w-fit items-center gap-2 text-lg text-gray-500'
          >
            <div>
              <span>Address</span> <RequiredFieldStar />
            </div>
            <BusinessAddressTooltip
              businessAddressInputType={businessAddressInputType}
            />
            <TooltipProvider delayDuration={200}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    type='button'
                    className='absolute right-0 top-0 h-fit py-1.5 text-black'
                    size='icon'
                    variant='ghost'
                    aria-label='Enter address and coordinates manually'
                    onClick={() =>
                      handleInputTypeChange(BusinessAddressInputEnum.MANUAL)
                    }
                  >
                    <PencilLine size={20} />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Enter address manually</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </FormLabel>
          <FormControl>
            <div className='relative'>
              <Input
                id='street'
                value={field.value}
                autoComplete='off'
                role='combobox'
                aria-expanded={isOpen}
                aria-controls='address-suggestions'
                placeholder='Start typing an address'
                className='w-full nm-flat-white-sm focus-visible:ring-1 focus-visible:ring-blue-500'
                onChange={({ target }) =>
                  handleInputChange(target.value, field.onChange)
                }
                onKeyDown={handleKeyDown}
                onBlur={() => setIsOpen(false)}
                onFocus={() => suggestions.length > 0 && setIsOpen(true)}
              />
              {isLoading && (
                <Loader2
                  size={20}
                  className='absolute right-2.5 top-2.5 animate-spin'
                />
              )}
              {isOpen && (
                <ul
                  id='address-suggestions'
                  role='listbox'
                  className='absolute z-20 mt-1 max-h-72 w-full overflow-auto rounded-md border bg-white py-1 shadow-lg'
                >
                  {suggestions.length === 0 && hasSearched && (
                    <li className='px-3 py-2 text-sm text-gray-500'>
                      No addresses found. Try other words or enter it manually.
                    </li>
                  )}
                  {suggestions.map((suggestion, index) => (
                    <li
                      key={`${suggestion.label}-${index}`}
                      role='option'
                      aria-selected={index === activeIndex}
                      className={`flex cursor-pointer items-start gap-2 px-3 py-2 text-sm hover:bg-gray-100 ${
                        index === activeIndex ? 'bg-gray-100' : ''
                      }`}
                      onMouseDown={(event) => {
                        event.preventDefault();
                        selectSuggestion(suggestion);
                      }}
                    >
                      <MapPin
                        size={16}
                        className='mt-0.5 shrink-0 text-gray-400'
                      />
                      <span>{suggestion.label}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </FormControl>
          {needsSelection && (
            <p className='text-sm font-medium text-destructive'>
              Pick an address from the suggestions or enter it manually.
            </p>
          )}
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
