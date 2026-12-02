import { Info } from 'lucide-react';

import HoverTooltip from '@/app/components/HoverTooltip';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/app/components/ui/popover';
import { BusinessAddressInputEnum } from '@/app/types/enums/BusinessAddressInputEnum';

interface BusinessAddressTooltipProps {
  businessAddressInputType: BusinessAddressInputEnum;
}

export default function BusinessAddressTooltip({
  businessAddressInputType,
}: BusinessAddressTooltipProps) {
  const content =
    businessAddressInputType === BusinessAddressInputEnum.AUTO ? (
      <p>
        Start typing an address and pick one of the suggestions (OpenStreetMap
        data). If you can&apos;t find it, switch to manual input.
      </p>
    ) : (
      <p>
        In manual input you fill in the street and the coordinates yourself. You
        can copy the coordinates from any map.
      </p>
    );

  return (
    <>
      <div className='hidden lg:flex'>
        <HoverTooltip
          triggerChildren={<Info size={20} />}
          contentChildren={<div className='max-w-[250px]'>{content}</div>}
        />
      </div>
      <div className='flex lg:hidden'>
        <Popover>
          <PopoverTrigger type='button'>
            <Info size={20} />
          </PopoverTrigger>
          <PopoverContent className='max-w-[250px]'>{content}</PopoverContent>
        </Popover>
      </div>
    </>
  );
}
