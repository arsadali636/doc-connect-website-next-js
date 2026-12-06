// Shared TypeScript types

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  hospital?: string;
  location?: string;
  avatarUrl?: string;
  isVerified?: boolean;
  connectionCount?: number;
  bio?: string;
}

export interface JobPost {
  id: string;
  title: string;
  organization: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Locum';
  specialty?: string;
  experience?: string;
  postedAt: string;
  isUrgent?: boolean;
}

export interface FeedPost {
  id: string;
  author: Doctor;
  content: string;
  imageUrl?: string;
  likeCount: number;
  commentCount: number;
  createdAt: string;
  category?: string;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  status: number;
}

export interface PaginatedResponse<T> {
  results: T[];
  count: number;
  next: string | null;
  previous: string | null;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  role?: 'doctor' | 'hospital' | 'other';
}
