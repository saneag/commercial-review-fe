export enum NotificationTypeEnum {
  BusinessRequested = 'BusinessRequested',
  BusinessApproved = 'BusinessApproved',
  BusinessRejected = 'BusinessRejected',
  BusinessCancelled = 'BusinessCancelled',
  ReviewCommented = 'ReviewCommented',
  ReviewLiked = 'ReviewLiked',
  CommentLiked = 'CommentLiked',
  ReportReceived = 'ReportReceived',
  ContentRemoved = 'ContentRemoved',
}

export interface NotificationType {
  id: number;
  type: NotificationTypeEnum;
  isRead: boolean;
  createdDate: string;
  actorName: string | null;
  businessId: number | null;
  businessTitle: string | null;
  reviewAuthorId: number | null;
  commentId: number | null;
  message: string | null;
}
