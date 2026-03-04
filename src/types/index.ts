export interface User {
  id: string;
  username: string;
  email: string;
  password: string;
}

export const VideoType = {
  FILM: 'FILM',
  SERIE: 'SERIE',
  DOCUMENTARY: 'DOCUMENTARY',
} as const;

export type VideoType = typeof VideoType[keyof typeof VideoType];

export interface Video {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  trailerUrl: string;
  duration: number;
  releaseYear: number;
  type: VideoType;
  category: string;
  rating: number;
  director: string;
  cast: string[];
  views?: number;
}

export interface Category {
  id: string;
  name: string;
}

export interface Watchlist {
  id: string;
  userId: string;
  videoId: string;
  addedAt: Date;
}

export interface WatchHistory {
  id: string;
  userId: string;
  videoId: string;
  watchedAt: Date;
  progressTime: number;
  completed: boolean;
}