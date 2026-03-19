import type { WordStatus } from "@/types";

const statusConfig: Record<WordStatus, { label: string; classes: string }> = {
  new: {
    label: "Yeni",
    classes: "bg-sand-dark text-charcoal-muted border border-sand-dark",
  },
  learning: {
    label: "Öğreniliyor",
    classes: "bg-terracotta/10 text-terracotta border border-terracotta/20",
  },
  review: {
    label: "Tekrar",
    classes: "bg-charcoal/5 text-charcoal border border-charcoal/15",
  },
  mastered: {
    label: "Öğrenildi",
    classes: "bg-charcoal text-cream border border-charcoal",
  },
};

interface BadgeProps {
  status: WordStatus;
  className?: string;
}

export function Badge({ status, className = "" }: BadgeProps) {
  const { label, classes } = statusConfig[status];
  return (
    <span
      className={[
        "inline-flex items-center px-2 py-0.5 rounded-full font-sans text-xs font-medium tracking-wide",
        classes,
        className,
      ].join(" ")}
    >
      {label}
    </span>
  );
}
