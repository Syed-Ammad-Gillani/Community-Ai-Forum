export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  bio?: string;
  score: number;
  createdAt: string;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  tags: string[];
  userId: string;
  user?: User;
  votes: Vote[];
  commentCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  id: string;
  postId: string;
  content: string;
  userId: string;
  user?: User;
  votes: Vote[];
  createdAt: string;
  updatedAt: string;
}

export interface Vote {
  id: string;
  userId: string;
  type: 'up' | 'down';
  targetType: 'post' | 'comment';
  targetId: string;
  createdAt: string;
}

export interface AuthUser {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  bio?: string;
  score: number;
  token: string;
}