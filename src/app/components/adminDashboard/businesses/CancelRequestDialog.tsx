import { Button } from '@/app/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/app/components/ui/dialog';
import { useCancelBusinessRequestMutation } from '@/app/redux/features/businessApi/businessApi';
import { BusinessType } from '@/app/types/business/BusinessType';
import { showToastSuccess } from '@/app/utils/showToastMessage';

interface CancelRequestDialogProps {
  business: BusinessType | null;
  onClose: () => void;
}

export default function CancelRequestDialog({
  business,
  onClose,
}: CancelRequestDialogProps) {
  const [cancelRequest, { isLoading }] = useCancelBusinessRequestMutation();

  const handleCancel = async () => {
    if (!business) return;

    try {
      await cancelRequest(business.id).unwrap();
      showToastSuccess('Business request cancelled');
      onClose();
    } catch (error) {}
  };

  return (
    <Dialog
      open={business !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Cancel this request?</DialogTitle>
          <DialogDescription>
            {business && `"${business.title}"`} and its images will be deleted.
            You can submit a new request later.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant='outline' onClick={onClose}>
            Keep request
          </Button>
          <Button
            variant='destructive'
            disabled={isLoading}
            onClick={handleCancel}
          >
            Cancel request
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
