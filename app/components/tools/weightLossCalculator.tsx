"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { Check, Copy, RotateCcw } from "lucide-react";
import {
  LB_PER_KG,
  TRIAL_MARKS,
  bmiCategory,
  calculate,
  formatWeight,
  trim,
  type WeightUnit,
} from "../../lib/weightLoss";

/** A weight as typed: `a` is the number, or the stones when the unit is "st" (then `b` holds the pounds). */
interface WeightField {
  a: string;
  b: string;
}

interface Fields {
  unit: WeightUnit;
  start: WeightField;
  current: WeightField;
  goal: WeightField;
  startDate: string;
  feet: string;
  inches: string;
  cm: string;
}

const EMPTY: WeightField = { a: "", b: "" };
const BLANK: Fields = {
  unit: "lb",
  start: EMPTY,
  current: EMPTY,
  goal: EMPTY,
  startDate: "",
  feet: "",
  inches: "",
  cm: "",
};

const STORAGE_KEY = "pikoura:weight-loss-calculator";
const DAY = 24 * 60 * 60 * 1000;

const UNITS: { value: WeightUnit; label: string }[] = [
  { value: "lb", label: "Pounds (lb)" },
  { value: "kg", label: "Kilograms (kg)" },
  { value: "st", label: "Stone & lb" },
];

const num = (s: string) => {
  const n = parseFloat(s.replace(",", "."));
  return Number.isFinite(n) ? n : undefined;
};

function toPounds(field: WeightField, unit: WeightUnit): number | undefined {
  const a = num(field.a);
  if (unit === "st") {
    const b = num(field.b) ?? 0;
    if (a === undefined && field.b.trim() === "") return undefined;
    const lb = (a ?? 0) * 14 + b;
    return lb > 0 ? lb : undefined;
  }
  if (a === undefined || a <= 0) return undefined;
  return unit === "kg" ? a * LB_PER_KG : a;
}

function fromPounds(lb: number | undefined, unit: WeightUnit): WeightField {
  if (lb === undefined) return EMPTY;
  if (unit === "st") {
    let st = Math.floor(lb / 14);
    let rest = Math.round((lb - st * 14) * 10) / 10;
    if (rest >= 14) {
      st += 1;
      rest = 0;
    }
    return { a: String(st), b: rest ? String(rest) : "0" };
  }
  const value = unit === "kg" ? lb / LB_PER_KG : lb;
  // two decimals in kg so switching back and forth doesn't drift (230 lb stays 230 lb)
  const places = unit === "kg" ? 100 : 10;
  return { a: String(Math.round(value * places) / places), b: "" };
}

function heightInches(f: Fields): number | undefined {
  if (f.unit === "kg") {
    const cm = num(f.cm);
    return cm && cm > 50 ? cm / 2.54 : undefined;
  }
  const ft = num(f.feet) ?? 0;
  const inch = num(f.inches) ?? 0;
  const total = ft * 12 + inch;
  return total > 20 ? total : undefined;
}

// numbers are kept on this device only, the same way saved articles are
let memory = "";
const listeners = new Set<() => void>();

function readStored(): string {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? memory;
  } catch {
    return memory;
  }
}

function store(fields: Fields) {
  memory = JSON.stringify(fields);
  try {
    localStorage.setItem(STORAGE_KEY, memory);
  } catch {
    /* private browsing keeps it in memory */
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function parseStored(raw: string): Fields {
  if (!raw) return BLANK;
  try {
    return { ...BLANK, ...(JSON.parse(raw) as Partial<Fields>) };
  } catch {
    return BLANK;
  }
}

function longDate(d: Date) {
  return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

export default function WeightLossCalculator() {
  const raw = useSyncExternalStore(subscribe, readStored, () => "");
  const f = useMemo(() => parseStored(raw), [raw]);
  const setF = store;
  const [now] = useState(() => Date.now());
  const [copied, setCopied] = useState(false);

  function switchUnit(unit: WeightUnit) {
    if (unit === f.unit) return;
    const h = heightInches(f);
    setF({
      ...f,
      unit,
      start: fromPounds(toPounds(f.start, f.unit), unit),
      current: fromPounds(toPounds(f.current, f.unit), unit),
      goal: fromPounds(toPounds(f.goal, f.unit), unit),
      cm: unit === "kg" && h ? String(Math.round(h * 2.54)) : f.cm,
      feet: unit !== "kg" && h ? String(Math.floor(h / 12)) : f.feet,
      inches: unit !== "kg" && h ? String(Math.round(h % 12)) : f.inches,
    });
  }

  const startLb = toPounds(f.start, f.unit);
  const currentLb = toPounds(f.current, f.unit);
  const goalLb = toPounds(f.goal, f.unit);
  const heightIn = heightInches(f);

  const days = useMemo(() => {
    if (!f.startDate) return undefined;
    const start = new Date(`${f.startDate}T00:00:00`);
    const diff = (now - start.getTime()) / DAY;
    return Number.isFinite(diff) && diff >= 0 ? diff : undefined;
  }, [f.startDate, now]);

  const result =
    startLb && currentLb ? calculate({ startLb, currentLb, goalLb, days, heightIn }) : undefined;

  const goalProblem =
    goalLb !== undefined && startLb !== undefined && goalLb >= startLb
      ? "Your goal weight should be lower than your starting weight."
      : undefined;

  const unit = f.unit;
  const w = (lb: number) => formatWeight(lb, unit);

  function summary(): string {
    if (!result) return "";
    const lines = [
      result.pct >= 0
        ? `I've lost ${trim(result.pct)}% of my starting weight (${w(result.lostLb)}).`
        : `I've gained ${trim(-result.pct)}% of my starting weight (${w(-result.lostLb)}).`,
    ];
    if (result.goal) lines.push(`Goal progress: ${trim(Math.max(0, result.goal.progressPct), 0)}%.`);
    if (result.pace) lines.push(`Average: ${w(result.pace.lbPerWeek)} (${trim(result.pace.pctPerWeek, 2)}%) a week.`);
    lines.push("Worked out with the Pikoura weight loss percentage calculator: https://www.pikoura.com/tools/weight-loss-percentage-calculator");
    return lines.join("\n");
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(summary());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked */
    }
  }

  const goalDate =
    result?.pace?.weeksToGoal !== undefined ? new Date(now + result.pace.weeksToGoal * 7 * DAY) : undefined;

  return (
    <div className="@container">
    <div className="grid border border-line bg-surface @4xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      {/* inputs */}
      <form className="border-b border-line p-5 @md:p-7 @4xl:border-r @4xl:border-b-0" onSubmit={(e) => e.preventDefault()}>
        <fieldset>
          <legend className="text-[11px] font-bold tracking-[0.88px] text-ink uppercase">Units</legend>
          <div className="mt-3 grid grid-cols-3 border border-line bg-paper p-1" role="radiogroup">
            {UNITS.map((u) => (
              <button
                key={u.value}
                type="button"
                role="radio"
                aria-checked={unit === u.value}
                onClick={() => switchUnit(u.value)}
                className={
                  unit === u.value
                    ? "min-h-10 bg-ink px-2 text-xs font-semibold text-white"
                    : "min-h-10 px-2 text-xs text-body hover:text-ink"
                }
              >
                {u.label}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="mt-6 space-y-5">
          <WeightInput id="start" label="Starting weight" unit={unit} value={f.start} onChange={(v) => setF({ ...f, start: v })} />
          <WeightInput id="current" label="Current weight" unit={unit} value={f.current} onChange={(v) => setF({ ...f, current: v })} />
        </div>

        <p className="mt-8 text-[11px] font-bold tracking-[0.88px] text-ink uppercase">
          Optional <span className="font-normal tracking-normal normal-case text-subtle">for goal, pace and BMI</span>
        </p>
        <div className="mt-4 space-y-5">
          <WeightInput id="goal" label="Goal weight" unit={unit} value={f.goal} onChange={(v) => setF({ ...f, goal: v })} />
          {goalProblem && <p className="-mt-3 text-xs text-accent-rose">{goalProblem}</p>}

          <div>
            <label htmlFor="startDate" className="block text-sm font-medium text-ink">
              Date of your starting weight
            </label>
            <input
              id="startDate"
              type="date"
              value={f.startDate}
              max={new Date().toISOString().slice(0, 10)}
              onChange={(e) => setF({ ...f, startDate: e.target.value })}
              className={`${INPUT} mt-2`}
            />
          </div>

          <div>
            <span className="block text-sm font-medium text-ink" id="height-label">
              Height
            </span>
            {unit === "kg" ? (
              <div className="relative mt-2">
                <input
                  aria-labelledby="height-label"
                  inputMode="decimal"
                  placeholder="170"
                  value={f.cm}
                  onChange={(e) => setF({ ...f, cm: e.target.value })}
                  className={`${INPUT} pr-12`}
                />
                <Suffix>cm</Suffix>
              </div>
            ) : (
              <div className="mt-2 grid grid-cols-2 gap-3">
                <div className="relative">
                  <input
                    aria-label="Height, feet"
                    inputMode="numeric"
                    placeholder="5"
                    value={f.feet}
                    onChange={(e) => setF({ ...f, feet: e.target.value })}
                    className={`${INPUT} pr-10`}
                  />
                  <Suffix>ft</Suffix>
                </div>
                <div className="relative">
                  <input
                    aria-label="Height, inches"
                    inputMode="decimal"
                    placeholder="7"
                    value={f.inches}
                    onChange={(e) => setF({ ...f, inches: e.target.value })}
                    className={`${INPUT} pr-10`}
                  />
                  <Suffix>in</Suffix>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between gap-4 border-t border-line pt-5">
          <p className="text-xs leading-relaxed text-subtle">Your numbers stay on this device. Nothing is sent to us.</p>
          <button
            type="button"
            onClick={() => setF({ ...BLANK, unit })}
            className="inline-flex shrink-0 items-center gap-2 text-[11px] font-bold tracking-[0.88px] text-ink uppercase"
          >
            <RotateCcw className="size-3.5" aria-hidden /> Clear
          </button>
        </div>
      </form>

      {/* results */}
      <div className="p-5 @md:p-7" aria-live="polite">
        {!result ? (
          <div className="flex h-full min-h-64 flex-col justify-center">
            <p className="text-[11px] font-bold tracking-[0.88px] text-primary uppercase">Your result</p>
            <p className="mt-3 font-serif text-3xl leading-tight text-ink md:text-4xl">
              Enter your starting and current weight to see the percentage you have lost.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-body">
              Add a goal weight, the date you started and your height to also see your goal progress, weekly pace,
              estimated goal date and BMI change.
            </p>
          </div>
        ) : (
          <>
            <p className="text-[11px] font-bold tracking-[0.88px] text-primary uppercase">
              {result.pct >= 0 ? "You have lost" : "You have gained"}
            </p>
            <p className="mt-2 flex items-baseline gap-3">
              <span className="font-serif text-6xl leading-none text-ink md:text-7xl">{trim(Math.abs(result.pct))}%</span>
              <span className="text-sm text-body">of your starting weight</span>
            </p>
            <p className="mt-3 text-sm text-body">
              That is <strong className="text-ink">{w(Math.abs(result.lostLb))}</strong>{" "}
              {result.pct >= 0 ? "down" : "up"} from {w(result.lostLb + currentLb!)}.{" "}
              {result.pct > 0 && <MilestoneLine pct={result.pct} />}
            </p>

            <ProgressTrack pct={result.pct} goalPct={result.goal?.pctNeeded} />

            <dl className="mt-7 grid grid-cols-2 gap-px border border-line bg-line @xl:grid-cols-3">
              <Stat label="Weight change" value={result.lostLb >= 0 ? `−${w(result.lostLb)}` : `+${w(-result.lostLb)}`} />
              <Stat label="Current weight" value={w(currentLb!)} />
              {result.goal ? (
                <Stat
                  label="Goal progress"
                  value={`${trim(Math.min(100, Math.max(0, result.goal.progressPct)), 0)}%`}
                  note={result.goal.remainingLb > 0 ? `${w(result.goal.remainingLb)} to go` : "Goal reached"}
                />
              ) : (
                <Stat label="Goal progress" value="—" note="Add a goal weight" />
              )}
              {result.pace ? (
                <Stat
                  label="Average a week"
                  value={result.pace.lbPerWeek >= 0 ? `−${w(result.pace.lbPerWeek)}` : `+${w(-result.pace.lbPerWeek)}`}
                  note={`${trim(Math.abs(result.pace.pctPerWeek), 2)}% of start over ${trim(result.pace.weeks, 0)} weeks`}
                />
              ) : (
                <Stat label="Average a week" value="—" note={days !== undefined ? "Needs at least 7 days" : "Add your start date"} />
              )}
              {goalDate ? (
                <Stat label="Goal date at this pace" value={goalDate.toLocaleDateString("en-US", { month: "short", year: "numeric" })} note={`About ${trim(result.pace!.weeksToGoal!, 0)} weeks`} />
              ) : (
                <Stat
                  label="Goal date at this pace"
                  value="—"
                  note={result.goal && result.goal.remainingLb === 0 ? "Goal reached" : "Needs a goal and start date"}
                />
              )}
              {result.bmi ? (
                <Stat label="BMI" value={`${trim(result.bmi.start)} → ${trim(result.bmi.now)}`} note={bmiCategory(result.bmi.now)} />
              ) : (
                <Stat label="BMI" value="—" note="Add your height" />
              )}
            </dl>

            {result.pace && result.pace.lbPerWeek > 2 && result.pace.weeks >= 2 && (
              <p className="mt-4 border-l-2 border-accent-orange pl-3 text-xs leading-relaxed text-body">
                You are averaging more than 2 lb (0.9 kg) a week. The CDC suggests 1 to 2 lb a week for most people.
                Faster loss can be expected in the first weeks or on prescribed medicine, but check in with your
                doctor if it continues.
              </p>
            )}

            <h3 className="mt-8 text-[11px] font-bold tracking-[0.88px] text-ink uppercase">Your milestones</h3>
            <table className="mt-3 w-full text-left text-sm">
              <thead>
                <tr className="border-b border-line text-xs text-subtle">
                  <th className="py-2 font-normal">Milestone</th>
                  <th className="py-2 font-normal">Weight to reach</th>
                  <th className="py-2 text-right font-normal">Status</th>
                </tr>
              </thead>
              <tbody>
                {result.milestones.map((m) => (
                  <tr key={m.pct} className="border-b border-line">
                    <td className="py-2.5 font-medium text-ink">{m.pct}% lost</td>
                    <td className="py-2.5 text-body">{w(m.weightLb)}</td>
                    <td className="py-2.5 text-right">
                      {m.reached ? (
                        <span className="inline-flex items-center gap-1 text-primary">
                          <Check className="size-4" aria-hidden /> Reached
                        </span>
                      ) : (
                        <span className="text-subtle">{w(currentLb! - m.weightLb)} to go</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-subtle">
                {f.startDate && days !== undefined ? `Started ${longDate(new Date(`${f.startDate}T00:00:00`))}.` : ""}
              </p>
              <button
                type="button"
                onClick={copy}
                className="inline-flex min-h-[46px] items-center gap-3 border border-ink bg-ink px-[19px] text-[11px] font-bold tracking-[0.88px] text-white uppercase"
              >
                {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
                {copied ? "Copied" : "Copy my result"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
    </div>
  );
}

const INPUT =
  "block min-h-12 w-full border border-line bg-white px-3 text-base text-ink placeholder:text-subtle/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary";

function Suffix({ children }: { children: React.ReactNode }) {
  return (
    <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-subtle">{children}</span>
  );
}

function WeightInput({
  id,
  label,
  unit,
  value,
  onChange,
}: {
  id: string;
  label: string;
  unit: WeightUnit;
  value: WeightField;
  onChange: (v: WeightField) => void;
}) {
  if (unit === "st") {
    return (
      <div>
        <span id={`${id}-label`} className="block text-sm font-medium text-ink">
          {label}
        </span>
        <div className="mt-2 grid grid-cols-2 gap-3">
          <div className="relative">
            <input
              aria-label={`${label}, stone`}
              inputMode="numeric"
              placeholder={id === "goal" ? "11" : "14"}
              value={value.a}
              onChange={(e) => onChange({ ...value, a: e.target.value })}
              className={`${INPUT} pr-10`}
            />
            <Suffix>st</Suffix>
          </div>
          <div className="relative">
            <input
              aria-label={`${label}, pounds`}
              inputMode="decimal"
              placeholder="4"
              value={value.b}
              onChange={(e) => onChange({ ...value, b: e.target.value })}
              className={`${INPUT} pr-10`}
            />
            <Suffix>lb</Suffix>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-ink">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          inputMode="decimal"
          placeholder={id === "goal" ? (unit === "kg" ? "75" : "165") : unit === "kg" ? "90" : "200"}
          value={value.a}
          onChange={(e) => onChange({ ...value, a: e.target.value })}
          className={`${INPUT} mt-2 pr-12`}
        />
        <span className="pointer-events-none absolute right-3 bottom-0 flex h-12 items-center text-sm text-subtle">{unit}</span>
      </div>
    </div>
  );
}

function Stat({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="bg-surface p-3.5">
      <dt className="text-[11px] text-subtle">{label}</dt>
      <dd className="mt-1 text-lg font-semibold text-ink">{value}</dd>
      {note && <dd className="mt-0.5 text-xs text-subtle">{note}</dd>}
    </div>
  );
}

function MilestoneLine({ pct }: { pct: number }) {
  if (pct >= 20) return <>That puts you past the 20% mark, in the range seen in the strongest medicine trials.</>;
  if (pct >= 15) return <>That is past 15%, beyond the average result in the semaglutide STEP 1 trial.</>;
  if (pct >= 10) return <>That is past 10%, a level linked with larger health benefits.</>;
  if (pct >= 5) return <>That is past 5%, the point where health benefits usually start to show.</>;
  return <>The first big marker is 5%, about {trim(5 - pct)} percentage points away.</>;
}

/** A bar from 0% to 25% (or further) with the milestones, two trial results, the goal and the user's own mark. */
function ProgressTrack({ pct, goalPct }: { pct: number; goalPct?: number }) {
  const max = Math.max(25, Math.ceil((Math.max(pct, goalPct ?? 0) + 2) / 5) * 5);
  const at = (p: number) => `${(Math.min(Math.max(p, 0), max) / max) * 100}%`;
  const ticks = Array.from({ length: max / 5 + 1 }, (_, i) => i * 5);

  return (
    <figure className="mt-7" aria-label={`Progress bar: ${trim(pct)}% lost`}>
      <div className="relative pt-7">
        <div className="relative h-3 bg-panel">
          <div className="absolute inset-y-0 left-0 bg-primary transition-[width] duration-500" style={{ width: at(pct) }} />
          {ticks.slice(1, -1).map((t) => (
            <span key={t} className="absolute inset-y-0 w-px bg-surface" style={{ left: at(t) }} />
          ))}
          {goalPct !== undefined && (
            <span className="absolute -top-1 -bottom-1 w-0.5 bg-accent-orange" style={{ left: at(goalPct) }} title="Your goal" />
          )}
        </div>
        <span
          className={`absolute top-0 bg-ink px-1.5 py-0.5 text-[10px] font-bold whitespace-nowrap text-white ${
            pct / max < 0.08 ? "" : pct / max > 0.92 ? "-translate-x-full" : "-translate-x-1/2"
          }`}
          style={{ left: at(pct) }}
        >
          You {trim(Math.max(pct, 0))}%
        </span>
      </div>
      <div className="relative mt-1.5 h-4 text-[10px] text-subtle">
        {ticks.map((t) => (
          <span key={t} className="absolute -translate-x-1/2" style={{ left: at(t) }}>
            {t}%
          </span>
        ))}
      </div>
      <div className="relative mt-2 h-10">
        {TRIAL_MARKS.map((m) => (
          <span
            key={m.label}
            className="absolute top-0 flex -translate-x-1/2 flex-col items-center text-center text-[10px] leading-tight text-sage-text"
            style={{ left: at(m.pct) }}
          >
            <span className="h-2 w-px bg-sage-line-strong" />
            <span className="mt-0.5 whitespace-nowrap">{m.label.split(" ")[0]}</span>
            <span className="whitespace-nowrap">{m.pct}%</span>
          </span>
        ))}
      </div>
      <figcaption className="mt-1 text-[11px] leading-relaxed text-subtle">
        Grey marks are average results from the STEP 1 (semaglutide, 68 weeks) and SURMOUNT-1 (tirzepatide 15 mg, 72
        weeks) trials.{goalPct !== undefined && " The orange line is your goal."}
      </figcaption>
    </figure>
  );
}
