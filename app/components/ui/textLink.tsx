import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ACCENT_BORDER, ACCENT_TEXT, type Accent } from "../../lib/accents";

interface TextLinkProps {
  href: string;
  children: React.ReactNode;
  /** Colors the text, line and arrow. Leave out for the normal black link. */
  accent?: Accent;
}

/** The smaller "READ ARTICLE →" link used inside article rows. */
export default function TextLink({ href, children, accent }: TextLinkProps) {
  const color = accent
    ? `${ACCENT_TEXT[accent]} ${ACCENT_BORDER[accent]}`
    : "border-ink text-ink";

  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 border-b pb-[3px] text-[10px] font-bold uppercase leading-[15px] tracking-[0.6px] ${color}`}
    >
      {children}
      <ArrowRight className="size-3.5 shrink-0" strokeWidth={1.5} aria-hidden />
    </Link>
  );
}