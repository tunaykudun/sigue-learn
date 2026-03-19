interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  className?: string;
}

export function ProgressBar({ value, max = 100, label, className = "" }: ProgressBarProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className={["w-full", className].join(" ")}>
      {label && (
        <div className="flex justify-between items-center mb-2">
          <span className="font-sans text-xs text-charcoal-muted">{label}</span>
          <span className="font-sans text-xs font-medium text-charcoal">
            {value}/{max}
          </span>
        </div>
      )}
      <div className="h-1 w-full bg-sand-dark rounded-full overflow-hidden">
        <div
          className="h-full bg-terracotta rounded-full transition-all duration-500 ease-out"
          style={{ width: `${pct}%` }}
          role="progressbar"
          aria-valuenow={value}
          aria-valuemin={0}
          aria-valuemax={max}
        />
      </div>
    </div>
  );
}
