import type { Metadata } from "next";
import Link from "next/link";
import WeightLossCalculator from "../../components/tools/weightLossCalculator";
import { SITE_NAME, SITE_URL, shareMetadata } from "../../lib/seo";
import { outboundRel } from "../../lib/links";
import { LB_PER_KG, trim } from "../../lib/weightLoss";

const PATH = "/tools/weight-loss-percentage-calculator";
const TITLE = "Weight Loss Percentage Calculator";
const DESCRIPTION =
  "Work out what percentage of your body weight you have lost in lb, kg or stone. See your milestones, goal progress, weekly pace, goal date and BMI change.";
const UPDATED = "2026-12-17";

// re-render every minute so footer and menu edits made in the admin show here too
export const revalidate = 60;

export const metadata: Metadata = shareMetadata({
  title: `${TITLE}: Figure Out Your % of Weight Lost`,
  description: DESCRIPTION,
  path: PATH,
});

const REF = { target: "_blank", rel: outboundRel("reference") };

const SOURCES = {
  cdc: "https://www.cdc.gov/healthy-weight-growth/losing-weight/index.html",
  step1: "https://www.nejm.org/doi/full/10.1056/NEJMoa2032183",
  surmount1: "https://www.nejm.org/doi/full/10.1056/NEJMoa2206038",
  bmi: "https://www.cdc.gov/bmi/adult-calculator/bmi-categories.html",
};

const LB_STARTS = [150, 175, 200, 225, 250, 275, 300, 350];
const KG_STARTS = [70, 80, 90, 100, 110, 120, 130, 150];
const PCTS = [5, 10, 15, 20];

const FAQ: { q: string; a: string }[] = [
  {
    q: "How do I figure out the percentage of weight I have lost?",
    a: "Subtract your current weight from your starting weight, divide the result by your starting weight, then multiply by 100. For example, going from 200 lb to 180 lb is a 20 lb loss. 20 ÷ 200 = 0.10, and 0.10 × 100 = 10%.",
  },
  {
    q: "Is the percentage the same in pounds, kilograms and stone?",
    a: "Yes. As long as both weights use the same unit, the percentage comes out the same, because it compares the two weights to each other. 90.7 kg to 81.6 kg is the same 10% as 200 lb to 180 lb.",
  },
  {
    q: "What is a good weight loss percentage?",
    a: "Losing 5% to 10% of your starting weight is the range the CDC links with better blood pressure, cholesterol and blood sugar. 10% to 15% is linked with larger benefits. In large trials of prescription GLP-1 medicines, average losses were about 15% to 21% over 68 to 72 weeks.",
  },
  {
    q: "How much weight loss per week is safe?",
    a: "The CDC says people who lose about 1 to 2 lb (0.5 to 0.9 kg) a week are more likely to keep the weight off. As a percentage, that is roughly 0.5% to 1% of body weight a week for most adults. The first week or two is often faster because of water loss.",
  },
  {
    q: "Should I use my starting weight or my last weigh-in?",
    a: "Use the weight you had on the day you started. Your total percentage should always be measured against that same starting point. To see the change for a single week, put last week's weight in as the starting weight and set the start date to that day.",
  },
  {
    q: "What is the difference between percent lost and percent of goal?",
    a: "Percent lost compares the weight you have lost to your starting weight. Percent of goal compares it to the total you planned to lose. If you start at 200 lb with a goal of 160 lb and now weigh 180 lb, you have lost 10% of your body weight and you are 50% of the way to your goal.",
  },
  {
    q: "Does weight loss percentage show fat loss?",
    a: "No. The scale counts everything: fat, muscle, water and the food in your gut. Your weight can move by 1 to 4 lb from day to day. Weigh yourself at the same time of day, and look at the trend over weeks rather than a single reading.",
  },
  {
    q: "How do I calculate weight loss percentage in Excel or Google Sheets?",
    a: "Put your starting weight in A2 and your current weight in B2, then type =(A2-B2)/A2 in C2 and format the cell as a percentage. To find the weight for a target such as 10%, use =A2*(1-0.10).",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": `${SITE_URL}${PATH}#calculator`,
      name: TITLE,
      url: `${SITE_URL}${PATH}`,
      description: DESCRIPTION,
      applicationCategory: "HealthApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      dateModified: UPDATED,
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: TITLE, item: `${SITE_URL}${PATH}` },
      ],
    },
  ],
};

export default function Page() {
  return (
    <article className="bg-paper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <header className="mx-auto max-w-6xl px-4 pt-10 md:px-6 md:pt-14">
        <p className="text-[11px] tracking-widest text-subtle uppercase">
          <Link href="/">Home</Link> / Tools / Weight loss percentage
        </p>
        <h1 className="mt-6 max-w-3xl font-serif text-4xl leading-tight text-ink md:text-6xl">
          Weight loss percentage calculator
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-body">
          Find out what percentage of your body weight you have lost, in pounds, kilograms or stone. Add a goal, a
          start date and your height to see your goal progress, weekly pace, likely goal date and BMI change.
        </p>
      </header>

      <section className="mx-auto mt-8 max-w-6xl px-4 md:px-6" aria-label="Calculator">
        <WeightLossCalculator />
        <p className="mt-3 text-xs leading-relaxed text-subtle">
          For general information only. This is not medical advice. Talk to your doctor before starting or changing a
          weight loss plan.
        </p>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-14 md:px-6 md:py-20">
        <div className="rich-text">
          <h2>How to calculate weight loss percentage</h2>
          <p>
            Weight loss percentage shows how much of your starting body weight you have lost. It lets you compare
            progress fairly: losing 20 lb means more for someone who started at 160 lb than for someone who started at
            320 lb.
          </p>
          <div className="border border-line bg-surface px-5 py-4 font-medium text-ink">
            Weight loss % = (starting weight − current weight) ÷ starting weight × 100
          </div>
          <ol>
            <li>Subtract your current weight from your starting weight. This is how much you have lost.</li>
            <li>Divide that number by your starting weight.</li>
            <li>Multiply by 100 to turn it into a percentage.</li>
          </ol>

          <h3>Worked examples</h3>
          <ul>
            <li>
              <strong>Pounds:</strong> 230 lb down to 207 lb. 230 − 207 = 23 lb. 23 ÷ 230 = 0.10. You have lost 10%.
            </li>
            <li>
              <strong>Kilograms:</strong> 95 kg down to 88 kg. 95 − 88 = 7 kg. 7 ÷ 95 = 0.0737. You have lost 7.4%.
            </li>
            <li>
              <strong>Stone:</strong> 16 st 0 lb down to 14 st 6 lb. Change both to pounds first: 224 lb and 202 lb.
              224 − 202 = 22 lb. 22 ÷ 224 = 0.098. You have lost 9.8%.
            </li>
            <li>
              <strong>Weight gain:</strong> 180 lb up to 189 lb. 180 − 189 = −9 lb. −9 ÷ 180 = −0.05. The minus sign
              means you have gained 5%.
            </li>
          </ul>
          <p>
            The most common mistake is dividing by your current weight instead of your starting weight. That makes your
            result look bigger than it is.
          </p>

          <h2>Weight loss percentage chart</h2>
          <p>Find your starting weight to see what you would weigh at each milestone.</p>
          <ChartTable starts={LB_STARTS} unit="lb" />
          <ChartTable starts={KG_STARTS} unit="kg" />

          <h2>What 5%, 10%, 15% and 20% weight loss mean</h2>
          <p>
            You do not need to reach a &ldquo;normal&rdquo; BMI to get health benefits. According to the{" "}
            <a href={SOURCES.cdc} {...REF}>
              CDC
            </a>
            , losing 5% to 10% of your body weight is likely to improve blood pressure, cholesterol and blood sugar.
          </p>
          <table>
            <thead>
              <tr>
                <th>Weight lost</th>
                <th>What it usually means</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>5%</td>
                <td>The first milestone most doctors look for. Health markers often start to improve.</td>
              </tr>
              <tr>
                <td>10%</td>
                <td>Linked with bigger improvements, including less strain on joints and better sleep.</td>
              </tr>
              <tr>
                <td>15%</td>
                <td>About the average result in the STEP 1 trial of semaglutide 2.4 mg over 68 weeks.</td>
              </tr>
              <tr>
                <td>20%+</td>
                <td>About the average result for the highest dose in the SURMOUNT-1 trial of tirzepatide.</td>
              </tr>
            </tbody>
          </table>

          <h2>How fast should you lose weight?</h2>
          <p>
            The{" "}
            <a href={SOURCES.cdc} {...REF}>
              CDC
            </a>{" "}
            says people who lose weight gradually, about 1 to 2 lb (0.5 to 0.9 kg) a week, are more likely to keep it
            off. As a share of your body weight, that is about 0.5% to 1% a week for most adults. Add the date you
            started to the calculator to see your own weekly average.
          </p>
          <p>
            Expect the first one or two weeks to be faster, mostly from water. After that, a slower and steadier line is
            normal. Day-to-day readings can jump by a few pounds, so compare weekly averages instead of single days.
          </p>

          <h2>Percent lost vs. percent of your goal</h2>
          <p>
            These two numbers answer different questions. <strong>Percent lost</strong> compares your loss to your
            starting weight. <strong>Percent of goal</strong> compares it to the total you planned to lose. Someone who
            starts at 200 lb, aims for 160 lb and now weighs 180 lb has lost 10% of their weight and is 50% of the way
            to their goal. The calculator shows both.
          </p>

          <h2>Weight loss percentage vs. BMI</h2>
          <p>
            BMI compares your weight to your height and puts you in a{" "}
            <a href={SOURCES.bmi} {...REF}>
              category
            </a>{" "}
            (under 18.5 is underweight, 18.5 to 24.9 healthy, 25 to 29.9 overweight, 30 and above obesity). It is
            useful as a rough guide, but it does not tell you how far you have come. Weight loss percentage does. Add
            your height to the calculator to see both side by side.
          </p>

          <h2>Weight loss percentage on GLP-1 medicines</h2>
          <p>
            Trials of weight loss medicines report results as a percentage of starting weight, so this is the number to
            use when you compare your progress.
          </p>
          <ul>
            <li>
              In the{" "}
              <a href={SOURCES.step1} {...REF}>
                STEP 1 trial
              </a>
              , adults taking semaglutide 2.4 mg lost an average of 14.9% of their body weight over 68 weeks, compared
              with 2.4% on placebo.
            </li>
            <li>
              In the{" "}
              <a href={SOURCES.surmount1} {...REF}>
                SURMOUNT-1 trial
              </a>
              , adults taking tirzepatide lost an average of 15.0% (5 mg), 19.5% (10 mg) and 20.9% (15 mg) over 72
              weeks, compared with 3.1% on placebo.
            </li>
          </ul>
          <p>
            Averages hide a wide range: some people lose much more and some much less. If you are thinking about these
            medicines, read our guides to <Link href="/health/glp-1-weight-loss-programs">GLP-1 weight loss programs</Link>,{" "}
            <Link href="/health/semaglutide-review">semaglutide</Link> and{" "}
            <Link href="/health/tirzepatide-review">tirzepatide</Link>.
          </p>

          <h2>Frequently asked questions</h2>
        </div>

        <div className="mt-6 divide-y divide-line border-y border-line">
          {FAQ.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-serif text-xl text-ink">
                {f.q}
                <span className="mt-1 text-2xl leading-none text-subtle transition-transform group-open:rotate-45" aria-hidden>
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-body">{f.a}</p>
            </details>
          ))}
        </div>

        <div className="rich-text mt-12">
          <h3>Sources</h3>
          <ul>
            <li>
              <a href={SOURCES.cdc} {...REF}>
                CDC: Losing Weight
              </a>
            </li>
            <li>
              <a href={SOURCES.bmi} {...REF}>
                CDC: Adult BMI Categories
              </a>
            </li>
            <li>
              <a href={SOURCES.step1} {...REF}>
                Wilding et al. Once-Weekly Semaglutide in Adults with Overweight or Obesity. NEJM, 2021
              </a>
            </li>
            <li>
              <a href={SOURCES.surmount1} {...REF}>
                Jastreboff et al. Tirzepatide Once Weekly for the Treatment of Obesity. NEJM, 2022
              </a>
            </li>
          </ul>
          <p className="text-xs text-subtle">
            Last updated{" "}
            {new Date(`${UPDATED}T12:00:00`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}.
            This calculator is for general information and is not a substitute for advice from a doctor.
          </p>
        </div>
      </div>
    </article>
  );
}

function ChartTable({ starts, unit }: { starts: number[]; unit: "lb" | "kg" }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Start ({unit})</th>
          {PCTS.map((p) => (
            <th key={p}>−{p}%</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {starts.map((s) => (
          <tr key={s}>
            <td>
              <strong>{s}</strong>
              {unit === "kg" && <span className="text-subtle"> ({Math.round(s * LB_PER_KG)} lb)</span>}
            </td>
            {PCTS.map((p) => (
              <td key={p}>{trim(s * (1 - p / 100))}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
