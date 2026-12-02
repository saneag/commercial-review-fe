import { MoreVertical } from 'lucide-react';

import ContentActionsMenu from '@/app/components/report/ContentActionsMenu';
import TimeoutGuard from '@/app/components/TimeoutGuard';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/app/components/ui/dropdown-menu';
import { useIsTimedOut } from '@/app/hooks/useIsTimedOut';
import { useDeleteCommentMutation } from '@/app/redux/features/commentApi/commentApi';
import { useAppSelector } from '@/app/redux/store';
import { ReportTargetTypeEnum } from '@/app/types/report/ReportType';
import { isAdminOrAbove } from '@/app/utils/permissions';

interface CommentDropdownMenuProps {
  isUpdatingComment: boolean;
  setIsUpdatingComment: (isUpdatingComment: boolean) => void;
  commentId: number;
  authorId: number;
}

export default function CommentDropdownMenu({
  isUpdatingComment,
  setIsUpdatingComment,
  commentId,
  authorId,
}: CommentDropdownMenuProps) {
  const { user, isAuth, role } = useAppSelector((state) => state.user);
  const { isTimedOut } = useIsTimedOut();

  const [deleteComment] = useDeleteCommentMutation();

  const handleCommentEdit = () => {
    setIsUpdatingComment(!isUpdatingComment);
  };

  const handleCommentDelete = () => {
    deleteComment({
      id: commentId,
    });
  };

  if (!isAuth) return null;

  if (authorId !== user?.id) {
    return (
      <ContentActionsMenu
        reportTargets={[
          {
            label: 'comment',
            targetType: ReportTargetTypeEnum.Comment,
            targetId: commentId,
          },
          {
            label: 'user',
            targetType: ReportTargetTypeEnum.User,
            targetId: authorId,
          },
        ]}
        deleteLabel='Delete comment'
        onDelete={isAdminOrAbove(role) ? handleCommentDelete : undefined}
      />
    );
  }

  return (
    <TimeoutGuard>
      <DropdownMenu>
        <DropdownMenuTrigger disabled={isTimedOut} aria-label='More actions'>
          <MoreVertical />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem
            onClick={handleCommentEdit}
            className='text-blue-500 hover:text-blue-600'
          >
            Edit
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={handleCommentDelete}
            className='text-red-500 hover:text-red-600'
          >
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </TimeoutGuard>
  );
}
