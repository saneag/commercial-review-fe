import { useFormContext } from 'react-hook-form';

import ThumbsDownButton from '@/app/components/reviewsList/personalReviewCard/ThumbsDownButton';
import ThumbsUpButton from '@/app/components/reviewsList/personalReviewCard/ThumbsUpButton';
import TimeoutGuard from '@/app/components/TimeoutGuard';
import { Button } from '@/app/components/ui/button';
import {
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/app/components/ui/form';
import { useIsTimedOut } from '@/app/hooks/useIsTimedOut';
import { RecommendationType } from '@/app/types/RecommendationType';

interface PersonalReviewCardActionButtonsProps {
  isDisabled: boolean;
  isEdit?: boolean;
  handleEdit?: () => void;
}

export default function PersonalReviewCardActionButtons({
  isDisabled,
  isEdit,
  handleEdit,
}: PersonalReviewCardActionButtonsProps) {
  const form = useFormContext();
  const { isTimedOut } = useIsTimedOut();

  return (
    <FormField
      name='recommendationType'
      control={form.control}
      render={({ field }) => (
        <FormItem>
          <FormControl>
            <div className='mt-3 flex flex-col gap-2'>
              <span>Do you recommend this business?</span>
              <div className='flex justify-between'>
                <div className='flex flex-wrap gap-2'>
                  <ThumbsUpButton
                    onChange={(value: RecommendationType) =>
                      field.onChange(value)
                    }
                    isDisabled={isDisabled}
                    isSelected={field.value === RecommendationType.Recommended}
                  />
                  <ThumbsDownButton
                    onChange={(value: RecommendationType) =>
                      field.onChange(value)
                    }
                    isDisabled={isDisabled}
                    isSelected={
                      field.value === RecommendationType.NotRecommended
                    }
                  />
                </div>
                <div className='flex flex-wrap-reverse justify-end gap-2'>
                  {isEdit && (
                    <Button
                      className='text-black nm-flat-gray-300-sm hover:bg-gray-400'
                      onClick={handleEdit}
                      type='button'
                    >
                      Cancel
                    </Button>
                  )}
                  <TimeoutGuard>
                    <Button
                      className='bg-gradient-to-tr from-purple-500/70 to-blue-500/70 text-white shadow-md brightness-125 hover:from-purple-500/50 hover:to-blue-500/50'
                      type='submit'
                      disabled={isDisabled || isTimedOut}
                    >
                      Post review
                    </Button>
                  </TimeoutGuard>
                </div>
              </div>
            </div>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
