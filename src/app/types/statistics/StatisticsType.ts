export interface StatisticsType {
  totals: {
    businesses: number;
    reviews: number;
    likes: number;
    averageRating: number;
  };
  businesses: {
    id: number;
    title: string;
    rating: number;
    reviewsCount: number;
    likes: number;
  }[];
  ratingTrend: {
    month: string;
    averageRating: number;
    reviewsCount: number;
  }[];
  recentReviews: {
    id?: number;
    businessId: number;
    businessTitle: string;
    authorName: string;
    rating: number;
    text: string | null;
    createdDate: string;
  }[];
}
