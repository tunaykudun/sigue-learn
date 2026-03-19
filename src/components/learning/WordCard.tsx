"use client";

import { Badge } from "@/components/ui/Badge";
import type { Vocabulary, UserProgress } from "@/types";

interface WordCardProps {
  word: Vocabulary;
  progress?: Pick<UserProgress, "status" | "interval_days">;
  onStartLearn?: (id: string) => void;
}

export function WordCard({ word, progress, onStartLearn }: WordCardProps) {
  const status = progress?.status ?? "new";

  return (
    <div className="bento-card group flex flex-col gap-4">
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <p className="font-serif text-2xl text-charcoal leading-tight truncate">
            {word.es_word}
          </p>
          <p className="font-sans text-sm text-charcoal-muted mt-0.5">
            {word.tr_translation}
          </p>
        </div>
        <Badge status={status} />
      </div>

      {word.part_of_speech && (
        <p className="font-sans text-xs text-charcoal-subtle uppercase tracking-widest">
          {word.part_of_speech}
        </p>
      )}

      {word.es_examples.length > 0 && (
        <p className="font-sans text-sm text-charcoal-muted italic border-l-2 border-sand-dark pl-3 leading-relaxed line-clamp-2">
          {word.es_examples[0]}
        </p>
      )}

      <div className="flex items-center justify-between mt-auto pt-2 border-t border-sand-dark">
        {progress && (
          <span className="font-sans text-xs text-charcoal-subtle">
            {progress.interval_days > 0
              ? `${progress.interval_days}g aralık`
              : "Yeni kelime"}
          </span>
        )}
        <button
          onClick={() => onStartLearn?.(word.id)}
          className="font-sans text-xs font-medium text-terracotta hover:text-terracotta-dark transition-colors duration-150 ml-auto"
        >
          Çalış →
        </button>
      </div>
    </div>
  );
}
