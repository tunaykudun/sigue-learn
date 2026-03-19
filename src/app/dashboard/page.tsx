import { StatsPanel } from "@/components/dashboard/StatsPanel";
import { DailyWordGrid } from "@/components/dashboard/DailyWordGrid";
import { DailyGoalBar, StreakWidget } from "@/components/dashboard/StreakWidget";
import type { Vocabulary, UserProgress } from "@/types";

const MOCK_WORDS: Array<{ vocabulary: Vocabulary; progress: Pick<UserProgress, "status" | "interval_days"> }> = [
  {
    vocabulary: {
      id: "1",
      es_word: "aprender",
      tr_translation: "öğrenmek",
      es_examples: ["Quiero aprender español.", "Ella aprende rápido."],
      tr_examples: ["İspanyolca öğrenmek istiyorum.", "O hızlı öğreniyor."],
      part_of_speech: "verb",
      category: "temel",
      audio_url: null,
      difficulty_level: 1,
      created_at: new Date().toISOString(),
    },
    progress: { status: "learning", interval_days: 1 },
  },
  {
    vocabulary: {
      id: "2",
      es_word: "caminar",
      tr_translation: "yürümek",
      es_examples: ["Me gusta caminar por el parque."],
      tr_examples: ["Parkta yürümeyi severim."],
      part_of_speech: "verb",
      category: "temel",
      audio_url: null,
      difficulty_level: 1,
      created_at: new Date().toISOString(),
    },
    progress: { status: "new", interval_days: 0 },
  },
  {
    vocabulary: {
      id: "3",
      es_word: "hermoso",
      tr_translation: "güzel",
      es_examples: ["Qué día tan hermoso.", "Es una ciudad hermosa."],
      tr_examples: ["Ne güzel bir gün.", "Güzel bir şehir."],
      part_of_speech: "adjective",
      category: "sıfatlar",
      audio_url: null,
      difficulty_level: 2,
      created_at: new Date().toISOString(),
    },
    progress: { status: "review", interval_days: 4 },
  },
  {
    vocabulary: {
      id: "4",
      es_word: "el tiempo",
      tr_translation: "zaman / hava",
      es_examples: ["No tengo tiempo.", "¿Cómo está el tiempo hoy?"],
      tr_examples: ["Zamanım yok.", "Bugün hava nasıl?"],
      part_of_speech: "noun",
      category: "günlük",
      audio_url: null,
      difficulty_level: 1,
      created_at: new Date().toISOString(),
    },
    progress: { status: "mastered", interval_days: 21 },
  },
  {
    vocabulary: {
      id: "5",
      es_word: "siempre",
      tr_translation: "her zaman",
      es_examples: ["Siempre llega tarde."],
      tr_examples: ["Her zaman geç gelir."],
      part_of_speech: "adverb",
      category: "temel",
      audio_url: null,
      difficulty_level: 1,
      created_at: new Date().toISOString(),
    },
    progress: { status: "learning", interval_days: 2 },
  },
  {
    vocabulary: {
      id: "6",
      es_word: "hablar",
      tr_translation: "konuşmak",
      es_examples: ["¿Puedes hablar más despacio?"],
      tr_examples: ["Daha yavaş konuşabilir misin?"],
      part_of_speech: "verb",
      category: "temel",
      audio_url: null,
      difficulty_level: 1,
      created_at: new Date().toISOString(),
    },
    progress: { status: "new", interval_days: 0 },
  },
];

export default function DashboardPage() {
  const dueToday = MOCK_WORDS.filter(
    (w) => w.progress.status === "new" || w.progress.status === "learning" || w.progress.status === "review"
  ).length;
  const learnedToday = 3;
  const streakDays = 7;
  const dailyGoal = 10;

  return (
    <main className="px-6 py-10 lg:px-18">
      <div className="max-w-7xl mx-auto">
        <header className="mb-10">
          <p className="font-sans text-xs font-medium tracking-widest uppercase text-charcoal-subtle mb-2">
            Günlük Pratik
          </p>
          <h1 className="font-serif text-display-md text-charcoal leading-tight">
            Bugün ne öğreniyoruz?
          </h1>
        </header>

        <div className="bento-grid">
          <StatsPanel
            dueToday={dueToday}
            learnedToday={learnedToday}
            streakDays={streakDays}
          />

          <DailyGoalBar reviewed={learnedToday} goal={dailyGoal} />
          <StreakWidget streak={streakDays} longestStreak={14} />

          <div className="col-span-12 mt-2" />

          <DailyWordGrid words={MOCK_WORDS} />
        </div>
      </div>
    </main>
  );
}
