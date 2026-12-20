import "server-only";

import { db } from "./db";
import type {
  AppSetting,
  CommunityAnswer,
  CommunityPost,
  DashboardStats,
  FeedbackItem,
  Note,
  Question,
  Quiz,
  QuizAttempt,
  Roadmap,
  User,
} from "./types";

type QuestionRow = Omit<Question, "options"> & { options_json: string };
type RoadmapRow = Omit<Roadmap, "stages"> & { stages_json: string };

export function getUsers(): User[] {
  return db
    .prepare(
      "SELECT id, username, email, role, bio, created_at FROM users ORDER BY created_at DESC, id DESC",
    )
    .all() as User[];
}

export function getUserById(id: number): User | null {
  return (
    (db
      .prepare("SELECT id, username, email, role, bio, created_at FROM users WHERE id = ?")
      .get(id) as User | undefined) ?? null
  );
}

export function getNotes(): Note[] {
  return db.prepare("SELECT * FROM notes ORDER BY updated_at DESC, id DESC").all() as Note[];
}

export function getNoteBySlug(slug: string): Note | null {
  return (db.prepare("SELECT * FROM notes WHERE slug = ?").get(slug) as Note | undefined) ?? null;
}

export function getRoadmaps(): Roadmap[] {
  const rows = db.prepare("SELECT * FROM roadmaps ORDER BY id ASC").all() as RoadmapRow[];
  return rows.map(({ stages_json, ...row }) => ({ ...row, stages: JSON.parse(stages_json) }));
}

export function getRoadmapBySlug(slug: string): Roadmap | null {
  const row = db.prepare("SELECT * FROM roadmaps WHERE slug = ?").get(slug) as
    | RoadmapRow
    | undefined;
  if (!row) return null;
  const { stages_json, ...rest } = row;
  return { ...rest, stages: JSON.parse(stages_json) };
}

export function getQuizzes(): Quiz[] {
  return db
    .prepare(
      `SELECT q.*, COUNT(qq.id) AS questionCount
       FROM quizzes q LEFT JOIN questions qq ON qq.quiz_id = q.id
       GROUP BY q.id ORDER BY q.id ASC`,
    )
    .all() as Quiz[];
}

export function getQuizById(id: number): Quiz | null {
  return (
    (db
      .prepare(
        `SELECT q.*, COUNT(qq.id) AS questionCount
         FROM quizzes q LEFT JOIN questions qq ON qq.quiz_id = q.id
         WHERE q.id = ? GROUP BY q.id`,
      )
      .get(id) as Quiz | undefined) ?? null
  );
}

export function getQuestions(quizId: number, level?: number): Question[] {
  const sql = level
    ? "SELECT * FROM questions WHERE quiz_id = ? AND level = ? ORDER BY id ASC"
    : "SELECT * FROM questions WHERE quiz_id = ? ORDER BY level ASC, id ASC";
  const rows = (level ? db.prepare(sql).all(quizId, level) : db.prepare(sql).all(quizId)) as QuestionRow[];
  return rows.map(({ options_json, ...row }) => ({ ...row, options: JSON.parse(options_json) }));
}

export function getQuizLevels(quizId: number): { level: number; count: number }[] {
  return db
    .prepare(
      "SELECT level, COUNT(*) AS count FROM questions WHERE quiz_id = ? GROUP BY level ORDER BY level ASC",
    )
    .all(quizId) as { level: number; count: number }[];
}

export function getAttempts(userId?: number, limit = 20): QuizAttempt[] {
  const sql = `SELECT a.*, q.title AS quiz_title, u.username
    FROM quiz_attempts a
    JOIN quizzes q ON q.id = a.quiz_id
    JOIN users u ON u.id = a.user_id
    ${userId ? "WHERE a.user_id = ?" : ""}
    ORDER BY a.created_at DESC, a.id DESC LIMIT ?`;
  return (userId ? db.prepare(sql).all(userId, limit) : db.prepare(sql).all(limit)) as QuizAttempt[];
}

export function getCommunityPosts(): CommunityPost[] {
  return db
    .prepare(
      `SELECT p.*, u.username,
        (SELECT COUNT(*) FROM community_answers a WHERE a.post_id = p.id) AS answer_count
       FROM community_posts p JOIN users u ON u.id = p.user_id
       ORDER BY p.created_at DESC, p.id DESC`,
    )
    .all() as CommunityPost[];
}

export function getPostById(id: number): CommunityPost | null {
  return (
    (db
      .prepare(
        `SELECT p.*, u.username,
          (SELECT COUNT(*) FROM community_answers a WHERE a.post_id = p.id) AS answer_count
         FROM community_posts p JOIN users u ON u.id = p.user_id WHERE p.id = ?`,
      )
      .get(id) as CommunityPost | undefined) ?? null
  );
}

export function getAnswers(postId: number): CommunityAnswer[] {
  return db
    .prepare(
      `SELECT a.*, u.username FROM community_answers a
       JOIN users u ON u.id = a.user_id WHERE a.post_id = ?
       ORDER BY a.created_at ASC, a.id ASC`,
    )
    .all(postId) as CommunityAnswer[];
}

export function getFeedback(): FeedbackItem[] {
  return db.prepare("SELECT * FROM feedback ORDER BY created_at DESC, id DESC").all() as FeedbackItem[];
}

export function getSettingsRows(): AppSetting[] {
  return db.prepare("SELECT key, value FROM settings ORDER BY key ASC").all() as AppSetting[];
}

export function getPublicStats() {
  const count = (sql: string) => (db.prepare(sql).get() as { count: number }).count;
  return {
    members: count("SELECT COUNT(*) AS count FROM users"),
    notes: count("SELECT COUNT(*) AS count FROM notes"),
    quizzes: count("SELECT COUNT(*) AS count FROM quizzes"),
    roadmaps: count("SELECT COUNT(*) AS count FROM roadmaps"),
    discussions: count("SELECT COUNT(*) AS count FROM community_posts"),
  };
}

export function getDashboardStats(userId: number): DashboardStats {
  const count = (sql: string, ...params: unknown[]) =>
    (db.prepare(sql).get(...params) as { count: number }).count;

  const mine = db
    .prepare("SELECT COUNT(*) AS count, COALESCE(AVG(score * 100.0 / total), 0) AS average FROM quiz_attempts WHERE user_id = ?")
    .get(userId) as { count: number; average: number };

  return {
    members: count("SELECT COUNT(*) AS count FROM users WHERE role = 'member'"),
    notes: count("SELECT COUNT(*) AS count FROM notes"),
    quizzes: count("SELECT COUNT(*) AS count FROM quizzes"),
    questions: count("SELECT COUNT(*) AS count FROM questions"),
    roadmaps: count("SELECT COUNT(*) AS count FROM roadmaps"),
    discussions: count("SELECT COUNT(*) AS count FROM community_posts"),
    attempts: count("SELECT COUNT(*) AS count FROM quiz_attempts"),
    openFeedback: count("SELECT COUNT(*) AS count FROM feedback WHERE status = 'open'"),
    myAttempts: mine.count,
    myAverage: Math.round(mine.average),
  };
}
