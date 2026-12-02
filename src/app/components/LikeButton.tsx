import { Heart } from 'lucide-react';

import {
  TIMEOUT_DISABLED_TITLE,
  useIsTimedOut,
} from '@/app/hooks/useIsTimedOut';

interface LikeButtonProps {
  currentUserLiked: boolean;
  likesCount: number;
  handleHeartClick: () => void;
}

export default function LikeButton({
  currentUserLiked,
  handleHeartClick,
  likesCount,
}: LikeButtonProps) {
  const { isTimedOut } = useIsTimedOut();

  return (
    <div
      className='flex items-center gap-2 pl-2'
      title={isTimedOut ? TIMEOUT_DISABLED_TITLE : undefined}
    >
      <Heart
        onClick={isTimedOut ? undefined : handleHeartClick}
        aria-disabled={isTimedOut}
        className={
          isTimedOut
            ? 'cursor-not-allowed opacity-50'
            : 'cursor-pointer transition-all duration-200 hover:scale-110 hover:opacity-80'
        }
        fill={currentUserLiked ? '#ff0000' : '#fff'}
        stroke={currentUserLiked ? '#ff0000' : '#000'}
        size={20}
      />
      <span className='text-gray-500'>{likesCount || 0}</span>
    </div>
  );
}
