/** Calculators an editor can add to an article. Add a new one here and it shows up in the article editor's list. */
export const CALCULATORS = [
  {
    id: "weight-loss-percentage",
    label: "Weight loss percentage",
    heading: "Work out your weight loss percentage",
    intro: "Enter your starting and current weight to see the percentage you have lost, your milestones and your weekly pace.",
    href: "/tools/weight-loss-percentage-calculator",
  },
] as const;

export type CalculatorId = (typeof CALCULATORS)[number]["id"];

export const findCalculator = (id: string | undefined) => CALCULATORS.find((c) => c.id === id);
