import { formatDistance } from 'date-fns';
import { Star, UserRound } from 'lucide-react';

import EntityEditDropdown from '@/app/components/EntityEditDropdown';
import ContentActionsMenu from '@/app/components/report/ContentActionsMenu';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/app/components/ui/avatar';
import { CardHeader } from '@/app/components/ui/card';
import { useDeleteUserReviewMutation } from '@/app/redux/features/reviewApi/reviewApi';
import { useAppSelector } from '@/app/redux/store';
import { ReportTargetTypeEnum } from '@/app/types/report/ReportType';
import { ReviewType } from '@/app/types/review/ReviewType';
import { isAdminOrAbove } from '@/app/utils/permissions';

interface ReviewCardHeaderProps {
  review: ReviewType;
  isEditable?: boolean;
  handleEdit?: () => void;
  handleDelete?: () => void;
}

export default function ReviewCardHeader({
  review,
  isEditable,
  handleEdit,
  handleDelete,
}: ReviewCardHeaderProps) {
  const { isAuth, user, role } = useAppSelector((state) => state.user);
  const [deleteUserReview] = useDeleteUserReviewMutation();

  const isOthersReview = isAuth && user?.id !== review.authorId;

  const getStarColor = (grade: number) => {
    if (grade <= 2) {
      return '#FD909B';
    }

    if (grade > 2 && grade <= 4) {
      return '#FFD297';
    }

    return '#71BEA2';
  };

  return (
    <CardHeader className='px-6 pb-2 pt-6'>
      <div className='flex justify-between gap-2'>
        <div className='flex flex-wrap items-center gap-1'>
          <Avatar>
            <AvatarImage src={review.author.avatar ?? ''} />
            <AvatarFallback>
              <UserRound />
            </AvatarFallback>
          </Avatar>
          <span>{`${review.author.firstName} ${review.author.lastName}`}</span>
          <span className='text-sm text-gray-500 max-2.5xs:indent-3'>
            {formatDistance(review.updatedDate, new Date(), {
              addSuffix: true,
            })}
          </span>
        </div>
        <div className='flex-y-center gap-2'>
          <p className='text-lg'>{review.grade}</p>
          <Star
            size={24}
            color={getStarColor(review.grade)}
            fill={getStarColor(review.grade)}
            className='drop-shadow'
          />
          {isEditable && (
            <EntityEditDropdown
              handleEdit={handleEdit}
              handleDelete={handleDelete}
            />
          )}
          {!isEditable && isOthersReview && (
            <ContentActionsMenu
              reportTargets={[
                {
                  label: 'review',
                  targetType: ReportTargetTypeEnum.Review,
                  targetId: review.authorId,
                  businessId: review.businessId,
                },
                {
                  label: 'user',
                  targetType: ReportTargetTypeEnum.User,
                  targetId: review.authorId,
                },
              ]}
              deleteLabel='Delete review'
              onDelete={
                isAdminOrAbove(role)
                  ? () =>
                      deleteUserReview({
                        businessId: review.businessId,
                        userId: review.authorId,
                      })
                  : undefined
              }
            />
          )}
        </div>
      </div>
    </CardHeader>
  );
}
