import { Grid2X2, Rows3 } from 'lucide-react';

import { Button } from '@/app/components/ui/button';
import { ListType } from '@/app/types/ListType';

interface ListTypeChangeButtonsProps {
  listType: ListType;
  setListType: (listType: ListType) => void;
}

export default function ListTypeChangeButtons({
  listType,
  setListType,
}: ListTypeChangeButtonsProps) {
  const listTypeButtons = [
    {
      type: ListType.List,
      icon: <Rows3 size={18} />,
      onClick: () => setListType(ListType.List),
    },
    {
      type: ListType.Grid,
      icon: <Grid2X2 size={18} />,
      onClick: () => setListType(ListType.Grid),
    },
  ];

  return (
    <div className='flex items-center gap-3 max-md:hidden'>
      {listTypeButtons.map((button, index) => (
        <Button
          key={index}
          variant='outline'
          size='icon'
          className={`p-2 ${
            button.type === listType
              ? 'border-purple-500 bg-purple-50 text-purple-600'
              : ''
          }`}
          onClick={button.onClick}
        >
          {button.icon}
        </Button>
      ))}
    </div>
  );
}
