interface StatCardProps {
  label: string;
  value: number | string;
  unit?: string;
  accent?: boolean;
}

function StatCard({ label, value, unit, accent = false }: StatCardProps) {
  return (
    <div className="bento-card flex flex-col justify-between min-h-[140px]">
      <p className="font-sans text-xs font-medium uppercase tracking-widest text-charcoal-subtle">
        {label}
      </p>
      <div>
        <p className={["font-serif leading-none", accent ? "text-terracotta" : "text-charcoal",
          "text-[3.5rem]"].join(" ")}>
          {value}
        </p>
        {unit && (
          <p className="font-sans text-sm text-charcoal-muted mt-1">{unit}</p>
        )}
      </div>
    </div>
  );
}

interface StatsPanelProps {
  dueToday: number;
  learnedToday: number;
  streakDays: number;
}

export function StatsPanel({ dueToday, learnedToday, streakDays }: StatsPanelProps) {
  return (
    <>
      <div className="col-span-12 sm:col-span-6 lg:col-span-4">
        <StatCard
          label="Bugün Tekrar Edilecek"
          value={dueToday}
          unit="kelime"
          accent
        />
      </div>
      <div className="col-span-12 sm:col-span-6 lg:col-span-4">
        <StatCard
          label="Bugün Öğrenilen"
          value={learnedToday}
          unit="kelime"
        />
      </div>
      <div className="col-span-12 sm:col-span-6 lg:col-span-4">
        <StatCard
          label="Günlük Seri"
          value={streakDays}
          unit="gün"
        />
      </div>
    </>
  );
}
