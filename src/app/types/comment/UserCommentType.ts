export interface UserCommentType {
  id: number;
  text: string;
  likesCount: number;
  businessId: number;
  businessTitle: string;
  businessLogoPath: string | null;
  reviewAuthorId: number;
  createdDate: string;
  updatedDate: string;
  wasEdited: boolean;
}
