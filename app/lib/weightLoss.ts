/** The sums behind the weight loss percentage calculator. Everything is worked out in pounds. */

export type WeightUnit = "lb" | "kg" | "st";

export const LB_PER_KG = 2.20462;
export const MILESTONES = [5, 10, 15, 20, 25] as const;

/** Clinical trial results shown next to the user's own number. */
export const TRIAL_MARKS = [
  { pct: 14.9, label: "Semaglutide 2.4 mg", detail: "STEP 1 trial, 68 weeks" },
  { pct: 20.9, label: "Tirzepatide 15 mg", detail: "SURMOUNT-1 trial, 72 weeks" },
] as const;

export const toLb = (value: number, unit: WeightUnit) => (unit === "kg" ? value * LB_PER_KG : value);
export const fromLb = (lb: number, unit: WeightUnit) => (unit === "kg" ? lb / LB_PER_KG : lb);

/** "12.3 lb", "5.6 kg" or "11 st 4 lb". */
export function formatWeight(lb: number, unit: WeightUnit, digits = 1): string {
  const sign = lb < 0 ? "−" : "";
  const abs = Math.abs(lb);
  if (unit === "st") {
    let st = Math.floor(abs / 14);
    let rest = Math.round((abs - st * 14) * 10) / 10;
    if (rest >= 14) {
      st += 1;
      rest = 0;
    }
    if (st === 0) return `${sign}${trim(rest, 1)} lb`;
    return `${sign}${st} st${rest > 0 ? ` ${trim(rest, 1)} lb` : ""}`;
  }
  return `${sign}${trim(fromLb(abs, unit), digits)} ${unit}`;
}

export function trim(n: number, digits = 1): string {
  return n.toLocaleString("en-US", { maximumFractionDigits: digits, minimumFractionDigits: 0 });
}

export function bmiCategory(bmi: number): string {
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Healthy weight";
  if (bmi < 30) return "Overweight";
  return "Obesity";
}

export interface WeightLossInput {
  startLb: number;
  currentLb: number;
  goalLb?: number;
  /** Days since the starting weigh-in. */
  days?: number;
  heightIn?: number;
}

export interface WeightLossResult {
  lostLb: number;
  /** Positive is a loss, negative is a gain. */
  pct: number;
  goal?: { lb: number; remainingLb: number; progressPct: number; pctNeeded: number };
  pace?: { weeks: number; lbPerWeek: number; pctPerWeek: number; weeksToGoal?: number };
  bmi?: { start: number; now: number; goal?: number };
  milestones: { pct: number; weightLb: number; reached: boolean }[];
}

export function calculate(input: WeightLossInput): WeightLossResult {
  const { startLb, currentLb, goalLb, days, heightIn } = input;
  const lostLb = startLb - currentLb;
  const pct = (lostLb / startLb) * 100;

  const result: WeightLossResult = {
    lostLb,
    pct,
    milestones: MILESTONES.map((m) => {
      const weightLb = startLb * (1 - m / 100);
      return { pct: m, weightLb, reached: currentLb <= weightLb };
    }),
  };

  if (goalLb !== undefined && goalLb > 0 && goalLb < startLb) {
    const planned = startLb - goalLb;
    result.goal = {
      lb: goalLb,
      remainingLb: Math.max(0, currentLb - goalLb),
      progressPct: (lostLb / planned) * 100,
      pctNeeded: (planned / startLb) * 100,
    };
  }

  if (days !== undefined && days >= 7) {
    const weeks = days / 7;
    const lbPerWeek = lostLb / weeks;
    result.pace = { weeks, lbPerWeek, pctPerWeek: pct / weeks };
    if (result.goal && result.goal.remainingLb > 0 && lbPerWeek > 0) {
      result.pace.weeksToGoal = result.goal.remainingLb / lbPerWeek;
    }
  }

  if (heightIn !== undefined && heightIn > 0) {
    const bmi = (lb: number) => (703 * lb) / (heightIn * heightIn);
    result.bmi = { start: bmi(startLb), now: bmi(currentLb), goal: result.goal ? bmi(result.goal.lb) : undefined };
  }

  return result;
}
