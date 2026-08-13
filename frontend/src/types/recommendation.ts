export type RecommendationType = 'MOVIE' | 'MUSIC' | 'BOOK' | 'OTHER';

export interface Recommendation {
  id: string;
  title: string;
  type: RecommendationType;
  creator?: string | null;
  notes?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface RecommendationInput {
  title: string;
  type: RecommendationType;
  creator?: string;
  notes?: string;
}
