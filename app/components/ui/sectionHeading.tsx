import LinkButton from "../ui/linkButton";
import { ACCENT_TEXT, type Accent } from "../../lib/accents";
import { SHOW_NUMBERS } from "../../lib/display";

interface SectionHeadingProps {
  /** Small uppercase label above the title, e.g. "What matters now" */
  eyebrow: string;
  title: string;
  /** Section number shown on desktop only, e.g. "01" */
  index?: string;
  /** Where the link on the right goes. Leave out to hide the link. */
  href?: string;
  linkLabel?: string;
  /** Colors the eyebrow label. Leave out for black. */
  accent?: Accent;
}

export default function SectionHeading({
  eyebrow,
  title,
  index,
  href,
  linkLabel = "View all",
  accent,
}: SectionHeadingProps) {
  return (
    <div className="flex items-end justify-between gap-6 border-b border-ink pb-[22px]">
      <div className="min-w-0">
        <p
          className={`h-6 pt-[6.5px] text-[10px] font-bold uppercase leading-[15px] tracking-[1.5px] ${accent ? ACCENT_TEXT[accent] : "text-ink"}`}
        >
          {eyebrow}
        </p>
        <h2 className="pt-[5px] font-serif text-[43px] font-medium leading-[41px] tracking-[-0.04em] text-ink lg:text-[43.96px]">
          {title}
        </h2>
      </div>

      {href && (
        <div className="flex shrink-0 items-center gap-7">
          {SHOW_NUMBERS && index && (
            <span className="hidden font-serif text-sm font-medium text-subtle lg:block">
              {index}
            </span>
          )}
          <LinkButton href={href}>{linkLabel}</LinkButton>
        </div>
      )}
    </div>
  );
}