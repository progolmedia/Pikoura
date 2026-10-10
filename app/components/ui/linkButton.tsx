import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface LinkButtonProps {
  href: string;
  children: React.ReactNode;
  /** "underline" = text link with a line. "solid" = dark filled button. */
  variant?: "underline" | "solid";
  className?: string;
}

const VARIANTS: Record<NonNullable<LinkButtonProps["variant"]>, string> = {
  underline: "border-b border-ink pb-[5px] pt-[3px] text-ink",
  solid: "min-h-[46px] border border-ink bg-ink px-[19px] text-white",
};

/** Small uppercase link with an arrow. */
export default function LinkButton({
  href,
  children,
  variant = "underline",
  className = "",
}: LinkButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-5 text-[11px] font-bold uppercase leading-[16.5px] tracking-[0.88px] ${VARIANTS[variant]} ${className}`}
    >
      {children}
      <ArrowRight className="size-4 shrink-0" strokeWidth={1.5} aria-hidden />
    </Link>
  );
}