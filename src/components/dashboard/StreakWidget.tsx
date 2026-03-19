import { ProgressBar } from "@/components/ui/ProgressBar";

interface DailyGoalBarProps {
  reviewed: number;
  goal: number;
}

export function DailyGoalBar({ reviewed, goal }: DailyGoalBarProps) {
  const pct = Math.min(100, Math.round((reviewed / goal) * 100));
  const done = reviewed >= goal;

  return (
    <div className="col-span-12 lg:col-span-8 bento-card flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-sans text-xs font-medium uppercase tracking-widest text-charcoal-subtle mb-1">
            Günlük Hedef
          </p>
          <p className="font-serif text-xl text-charcoal">
            {done ? "Hedef tamamlandı!" : `${goal - reviewed} kelime kaldı`}
          </p>
        </div>
        <span
          className={[
            "font-sans text-2xl font-semibold tabular-nums",
            done ? "text-charcoal" : "text-terracotta",
          ].join(" ")}
        >
          {pct}%
        </span>
      </div>
      <ProgressBar value={reviewed} max={goal} />
      <p className="font-sans text-xs text-charcoal-subtle">
        {reviewed} / {goal} kelime
      </p>
    </div>
  );
}

interface StreakWidgetProps {
  streak: number;
  longestStreak: number;
}

export function StreakWidget({ streak, longestStreak }: StreakWidgetProps) {
  return (
    <div className="col-span-12 lg:col-span-4 bento-card flex flex-col justify-between min-h-[160px]">
      <p className="font-sans text-xs font-medium uppercase tracking-widest text-charcoal-subtle">
        En Uzun Seri
      </p>
      <div>
        <p className="font-serif text-[3.5rem] text-charcoal leading-none">{streak}</p>
        <p className="font-sans text-sm text-charcoal-muted mt-1">
          gün &nbsp;·&nbsp; Rekor: {longestStreak}g
        </p>
      </div>
      <div className="flex gap-1 mt-2">
        {Array.from({ length: 7 }).map((_, i) => (
          <div
            key={i}
            className={[
              "flex-1 h-1.5 rounded-full",
              i < (streak % 7 || (streak > 0 ? 7 : 0))
                ? "bg-terracotta"
                : "bg-sand-dark",
            ].join(" ")}
          />
        ))}
      </div>
    </div>
  );
}
