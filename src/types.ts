export interface Comment {
  id: string;
  text: string;
  createdAt: string; // ISO string
  privateId: string; // e.g. #abc3y
}

export interface Confession {
  id: string;
  text: string;
  vibe: string; // 'Crush' | 'Academic Stress' | 'Late Night' | 'Dorm Life' | 'Friendship' | 'Random'
  likes: number;
  relatableCount: number;
  comments: Comment[];
  createdAt: string; // ISO string
  imageUrl?: string;
  privateId: string; // e.g., #829x
  isFlagged?: boolean;
}

export interface WeeklyStats {
  newWhispersCount: number;
  globalMood: string;
  anonymityRate: number;
  topContributorName: string;
  topContributorPosts: number;
  categoryStats: { name: string; count: string }[];
}
