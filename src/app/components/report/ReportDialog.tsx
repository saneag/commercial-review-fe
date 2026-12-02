import { useState } from 'react';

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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/app/components/ui/select';
import { Textarea } from '@/app/components/ui/textarea';
import { useCreateReportMutation } from '@/app/redux/features/reportApi/reportApi';
import {
  ReportReasonEnum,
  reportReasonToText,
  ReportTargetTypeEnum,
} from '@/app/types/report/ReportType';
import { getApiErrorMessage } from '@/app/utils/getApiErrorMessage';
import { showToastError, showToastSuccess } from '@/app/utils/showToastMessage';

interface ReportDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  targetType: ReportTargetTypeEnum;
  targetId: number;
  businessId?: number;
  targetLabel: string;
}

export default function ReportDialog({
  open,
  onOpenChange,
  targetType,
  targetId,
  businessId,
  targetLabel,
}: ReportDialogProps) {
  const [reason, setReason] = useState<ReportReasonEnum>(ReportReasonEnum.Spam);
  const [details, setDetails] = useState('');

  const [createReport, { isLoading }] = useCreateReportMutation();

  const handleOpenChange = (value: boolean) => {
    if (!value) {
      setReason(ReportReasonEnum.Spam);
      setDetails('');
    }
    onOpenChange(value);
  };

  const handleSubmit = async () => {
    try {
      await createReport({
        targetType,
        targetId,
        businessId,
        reason,
        details: details.trim() || undefined,
      }).unwrap();
      showToastSuccess('Thanks, your report was sent to the moderators');
      handleOpenChange(false);
    } catch (error: any) {
      showToastError(
        error?.status === 409
          ? 'You have already reported this'
          : getApiErrorMessage(error) || 'Could not send the report'
      );
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Report {targetLabel}</DialogTitle>
          <DialogDescription>
            Tell the moderators what is wrong with this content.
          </DialogDescription>
        </DialogHeader>
        <Select
          value={String(reason)}
          onValueChange={(value) => setReason(Number(value))}
        >
          <SelectTrigger aria-label='Reason'>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(reportReasonToText).map(([value, text]) => (
              <SelectItem key={value} value={value}>
                {text}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Textarea
          value={details}
          maxLength={500}
          placeholder='Details (optional)'
          onChange={(event) => setDetails(event.target.value)}
        />
        <DialogFooter>
          <Button variant='outline' onClick={() => handleOpenChange(false)}>
            Cancel
          </Button>
          <Button
            variant='destructive'
            disabled={isLoading}
            onClick={handleSubmit}
          >
            Send report
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
