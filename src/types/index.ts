export type WordStatus = "new" | "learning" | "review" | "mastered";
export type PartOfSpeech = "noun" | "verb" | "adjective" | "adverb" | "phrase" | "conjunction" | "preposition" | "pronoun" | "interjection";
export type UserLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export interface Profile {
  id: string;
  username: string;
  display_name: string;
  level: UserLevel;
  daily_goal: number;
  created_at: string;
}

export interface Vocabulary {
  id: string;
  es_word: string;
  tr_translation: string;
  es_examples: string[];
  tr_examples: string[];
  part_of_speech: PartOfSpeech;
  category: string;
  audio_url: string | null;
  difficulty_level: number;
  created_at: string;
}

export interface UserProgress {
  id: string;
  user_id: string;
  word_id: string;
  repetitions: number;
  ease_factor: number;
  interval_days: number;
  due_date: string;
  last_reviewed_at: string | null;
  status: WordStatus;
}

export interface LearningSession {
  id: string;
  user_id: string;
  words_reviewed: number;
  words_correct: number;
  duration_seconds: number;
  completed_at: string;
}

export interface SessionReview {
  id: string;
  session_id: string;
  word_id: string;
  quality_score: number;
  response_time_ms: number;
}

export interface SRSResult {
  repetitions: number;
  ease_factor: number;
  interval_days: number;
  due_date: Date;
  status: WordStatus;
}

export interface DashboardStats {
  due_today: number;
  learned_today: number;
  streak_days: number;
  total_mastered: number;
}
