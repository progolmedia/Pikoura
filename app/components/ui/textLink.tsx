import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface TextLinkProps {
  href: string;
  children: React.ReactNode;
}

/** The smaller "READ ARTICLE →" link used inside article rows. */
export default function TextLink({ href, children }: TextLinkProps) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 border-b border-ink pb-[3px] text-[10px] font-bold uppercase leading-[15px] tracking-[0.6px] text-ink"
    >
      {children}
      <ArrowRight className="size-3.5 shrink-0" strokeWidth={1.5} aria-hidden />
    </Link>
  );
}