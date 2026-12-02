import { useState } from 'react';

import { MoreVertical } from 'lucide-react';

import ReportDialog from '@/app/components/report/ReportDialog';
import TimeoutGuard from '@/app/components/TimeoutGuard';
import { Button } from '@/app/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/app/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/app/components/ui/dropdown-menu';
import { useIsTimedOut } from '@/app/hooks/useIsTimedOut';
import { ReportTargetTypeEnum } from '@/app/types/report/ReportType';

export interface ReportTarget {
  label: string;
  targetType: ReportTargetTypeEnum;
  targetId: number;
  businessId?: number;
}

interface ContentActionsMenuProps {
  reportTargets: ReportTarget[];
  onDelete?: () => void;
  deleteLabel?: string;
}

// Menu for content written by someone else: report it or its author, delete it (admins).
export default function ContentActionsMenu({
  reportTargets,
  onDelete,
  deleteLabel = 'Delete',
}: ContentActionsMenuProps) {
  const [reporting, setReporting] = useState<ReportTarget | null>(null);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const { isTimedOut } = useIsTimedOut();

  if (reportTargets.length === 0 && !onDelete) return null;

  return (
    <>
      <TimeoutGuard>
        <DropdownMenu>
          <DropdownMenuTrigger disabled={isTimedOut} aria-label='More actions'>
            <MoreVertical />
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            {reportTargets.map((target) => (
              <DropdownMenuItem
                key={`${target.targetType}-${target.targetId}`}
                onSelect={() => setReporting(target)}
              >
                Report {target.label}
              </DropdownMenuItem>
            ))}
            {onDelete && (
              <DropdownMenuItem
                className='text-red-500 hover:text-red-600'
                onSelect={() => setIsConfirmingDelete(true)}
              >
                {deleteLabel}
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </TimeoutGuard>
      {reporting && (
        <ReportDialog
          open
          onOpenChange={(open) => !open && setReporting(null)}
          targetType={reporting.targetType}
          targetId={reporting.targetId}
          businessId={reporting.businessId}
          targetLabel={reporting.label}
        />
      )}
      <Dialog open={isConfirmingDelete} onOpenChange={setIsConfirmingDelete}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{deleteLabel}?</DialogTitle>
            <DialogDescription>
              This removes the content for everyone and cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant='outline'
              onClick={() => setIsConfirmingDelete(false)}
            >
              Cancel
            </Button>
            <Button
              variant='destructive'
              onClick={() => {
                setIsConfirmingDelete(false);
                onDelete?.();
              }}
            >
              {deleteLabel}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
