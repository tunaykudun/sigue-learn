import type { SRSResult, UserProgress, WordStatus } from "@/types";

const MIN_EASE_FACTOR = 1.3;
const INITIAL_EASE_FACTOR = 2.5;

export function calculateSRS(
  progress: Pick<UserProgress, "repetitions" | "ease_factor" | "interval_days">,
  qualityScore: number
): SRSResult {
  let { repetitions, ease_factor, interval_days } = progress;

  const newEaseFactor = Math.max(
    MIN_EASE_FACTOR,
    ease_factor + (0.1 - (5 - qualityScore) * (0.08 + (5 - qualityScore) * 0.02))
  );

  let newInterval: number;
  let newRepetitions: number;
  let status: WordStatus;

  if (qualityScore < 3) {
    newRepetitions = 0;
    newInterval = 1;
    status = "learning";
  } else {
    newRepetitions = repetitions + 1;
    if (newRepetitions === 1) {
      newInterval = 1;
    } else if (newRepetitions === 2) {
      newInterval = 6;
    } else {
      newInterval = Math.round(interval_days * newEaseFactor);
    }

    if (newInterval >= 21) {
      status = "mastered";
    } else if (newInterval >= 4) {
      status = "review";
    } else {
      status = "learning";
    }
  }

  const dueDate = new Date();
  dueDate.setDate(dueDate.getDate() + newInterval);

  return {
    repetitions: newRepetitions,
    ease_factor: newEaseFactor,
    interval_days: newInterval,
    due_date: dueDate,
    status,
  };
}

export function initializeProgress(): Pick<
  UserProgress,
  "repetitions" | "ease_factor" | "interval_days" | "status" | "due_date"
> {
  return {
    repetitions: 0,
    ease_factor: INITIAL_EASE_FACTOR,
    interval_days: 0,
    status: "new",
    due_date: new Date().toISOString(),
  };
}
