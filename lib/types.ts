export type Role = "admin" | "member";

export interface User {
  id: number;
  username: string;
  email: string;
  role: Role;
  bio: string;
  created_at: string;
}

export interface Note {
  id: number;
  slug: string;
  title: string;
  category: string;
  summary: string;
  content: string;
  read_minutes: number;
  created_at: string;
  updated_at: string;
}

export interface RoadmapStage {
  title: string;
  duration: string;
  topics: string[];
}

export interface Roadmap {
  id: number;
  slug: string;
  title: string;
  description: string;
  target_role: string;
  level: string;
  stages: RoadmapStage[];
  created_at: string;
}

export interface Quiz {
  id: number;
  title: string;
  description: string;
  category: string;
  difficulty: string;
  created_at: string;
  questionCount?: number;
}

export interface Question {
  id: number;
  quiz_id: number;
  question: string;
  options: string[];
  answer_index: number;
  explanation: string;
  level: number;
}

export interface QuizAttempt {
  id: number;
  user_id: number;
  quiz_id: number;
  score: number;
  total: number;
  created_at: string;
  quiz_title?: string;
  username?: string;
}

export interface CommunityPost {
  id: number;
  user_id: number;
  title: string;
  body: string;
  tags: string[];
  created_at: string;
  username: string;
  answer_count: number;
}

export interface CommunityAnswer {
  id: number;
  post_id: number;
  user_id: number;
  body: string;
  created_at: string;
  username: string;
}

export interface FeedbackItem {
  id: number;
  user_id: number | null;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: "open" | "resolved";
  created_at: string;
}

export interface AppSetting {
  key: string;
  value: string;
}

export interface DashboardStats {
  members: number;
  notes: number;
  quizzes: number;
  questions: number;
  roadmaps: number;
  discussions: number;
  attempts: number;
  openFeedback: number;
  myAttempts: number;
  myAverage: number;
}
