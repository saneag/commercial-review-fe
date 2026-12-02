import { useState } from 'react';

import { Flag } from 'lucide-react';

import ReportDialog from '@/app/components/report/ReportDialog';
import { Button } from '@/app/components/ui/button';
import { useAppSelector } from '@/app/redux/store';
import { ReportTargetTypeEnum } from '@/app/types/report/ReportType';

interface ReportButtonProps {
  targetType: ReportTargetTypeEnum;
  targetId: number;
  targetLabel: string;
  ownerId?: number;
}

export default function ReportButton({
  targetType,
  targetId,
  targetLabel,
  ownerId,
}: ReportButtonProps) {
  const [open, setOpen] = useState(false);
  const { isAuth, user } = useAppSelector((state) => state.user);

  if (!isAuth || (ownerId !== undefined && ownerId === user?.id)) return null;

  return (
    <>
      <Button
        variant='ghost'
        size='sm'
        className='gap-1 text-gray-500 hover:text-red-600'
        onClick={() => setOpen(true)}
      >
        <Flag size={16} />
        Report
      </Button>
      <ReportDialog
        open={open}
        onOpenChange={setOpen}
        targetType={targetType}
        targetId={targetId}
        targetLabel={targetLabel}
      />
    </>
  );
}
