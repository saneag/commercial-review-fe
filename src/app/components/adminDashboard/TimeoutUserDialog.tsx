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

const NO_EXPIRY = 'none';

const durationOptions = [
  { label: '1 hour', value: '1' },
  { label: '1 day', value: '24' },
  { label: '7 days', value: '168' },
  { label: '30 days', value: '720' },
  { label: 'No expiry', value: NO_EXPIRY },
];

interface TimeoutUserDialogProps {
  open: boolean;
  description: string;
  isPending: boolean;
  onClose: () => void;
  onConfirm: (durationHours: number | null, reason: string) => void;
}

export default function TimeoutUserDialog({
  open,
  description,
  isPending,
  onClose,
  onConfirm,
}: TimeoutUserDialogProps) {
  const [duration, setDuration] = useState('24');
  const [reason, setReason] = useState('');

  const handleOpenChange = (isOpen: boolean) => {
    if (isOpen) return;

    setDuration('24');
    setReason('');
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Timeout this user?</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <Select value={duration} onValueChange={setDuration}>
          <SelectTrigger aria-label='Duration'>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {durationOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Textarea
          value={reason}
          maxLength={500}
          placeholder='Reason'
          onChange={(event) => setReason(event.target.value)}
        />
        <DialogFooter>
          <Button variant='outline' onClick={() => handleOpenChange(false)}>
            Cancel
          </Button>
          <Button
            variant='destructive'
            disabled={isPending || !reason.trim()}
            onClick={() =>
              onConfirm(
                duration === NO_EXPIRY ? null : Number(duration),
                reason.trim()
              )
            }
          >
            Timeout user
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
