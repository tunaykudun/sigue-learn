import Link from "next/link";
import { WordCard } from "@/components/learning/WordCard";
import type { Vocabulary, UserProgress } from "@/types";

interface DailyWordGridProps {
  words: Array<{
    vocabulary: Vocabulary;
    progress: Pick<UserProgress, "status" | "interval_days">;
  }>;
}

function EmptyState() {
  return (
    <div className="col-span-12 bento-card flex flex-col items-center justify-center py-16 gap-4">
      <div className="w-12 h-12 rounded-full border-2 border-sand-dark flex items-center justify-center">
        <span className="font-serif text-xl text-charcoal-subtle">✓</span>
      </div>
      <div className="text-center">
        <p className="font-serif text-xl text-charcoal">Bugün tamamlandı</p>
        <p className="font-sans text-sm text-charcoal-muted mt-1">
          Tüm tekrarlar bitti. Yeni kelimeler eklemek ister misin?
        </p>
      </div>
    </div>
  );
}

export function DailyWordGrid({ words }: DailyWordGridProps) {
  if (words.length === 0) return <EmptyState />;

  return (
    <>
      <div className="col-span-12 flex items-center justify-between">
        <h2 className="font-serif text-2xl text-charcoal">Günün Kelimeleri</h2>
        <Link
          href="/learn"
          className="font-sans text-sm font-medium text-terracotta hover:text-terracotta-dark transition-colors duration-150"
        >
          Tümünü Çalış →
        </Link>
      </div>
      {words.map(({ vocabulary, progress }) => (
        <div key={vocabulary.id} className="col-span-12 sm:col-span-6 lg:col-span-4">
          <WordCard word={vocabulary} progress={progress} />
        </div>
      ))}
    </>
  );
}
