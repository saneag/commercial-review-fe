export enum ReportTargetTypeEnum {
  Business = 0,
  Review = 1,
  Comment = 2,
  User = 3,
}

export enum ReportReasonEnum {
  Spam = 0,
  Offensive = 1,
  Fake = 2,
  Other = 3,
}

export enum ReportStatusEnum {
  Open = 0,
  Resolved = 1,
  Dismissed = 2,
}

export enum ReportResolutionEnum {
  None = 0,
  ContentDeleted = 1,
  UserBanned = 2,
  Dismissed = 3,
  UserTimedOut = 4,
}

export enum ReportResolveActionEnum {
  DeleteContent = 0,
  BanUser = 1,
  TimeoutUser = 2,
}

export const reportTargetTypeToText: Record<ReportTargetTypeEnum, string> = {
  [ReportTargetTypeEnum.Business]: 'Business',
  [ReportTargetTypeEnum.Review]: 'Review',
  [ReportTargetTypeEnum.Comment]: 'Comment',
  [ReportTargetTypeEnum.User]: 'User',
};

export const reportReasonToText: Record<ReportReasonEnum, string> = {
  [ReportReasonEnum.Spam]: 'Spam',
  [ReportReasonEnum.Offensive]: 'Offensive',
  [ReportReasonEnum.Fake]: 'Fake',
  [ReportReasonEnum.Other]: 'Other',
};

export const reportResolutionToText: Record<ReportResolutionEnum, string> = {
  [ReportResolutionEnum.None]: 'None',
  [ReportResolutionEnum.ContentDeleted]: 'Content deleted',
  [ReportResolutionEnum.UserBanned]: 'User banned',
  [ReportResolutionEnum.Dismissed]: 'Dismissed',
  [ReportResolutionEnum.UserTimedOut]: 'User timed out',
};

export interface ReportType {
  id: number;
  targetType: ReportTargetTypeEnum;
  targetId: number;
  businessId: number | null;
  reason: ReportReasonEnum;
  details: string | null;
  status: ReportStatusEnum;
  resolution: ReportResolutionEnum;
  reporter: { id: number; name: string };
  targetPreview: {
    title: string | null;
    text: string | null;
    ownerId: number | null;
    ownerName: string | null;
  } | null;
  createdAt: string;
}

export interface ReportCreateType {
  targetType: ReportTargetTypeEnum;
  targetId: number;
  businessId?: number;
  reason: ReportReasonEnum;
  details?: string;
}

export interface ReportQueryParams {
  pageNumber: number;
  pageSize: number;
  status?: ReportStatusEnum;
  targetType?: ReportTargetTypeEnum;
}
