import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface LinkButtonProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

/** Small uppercase text link with an arrow and an underline. */
export default function LinkButton({
  href,
  children,
  className = "",
}: LinkButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-5 border-b border-ink pb-[5px] pt-[3px] text-[11px] font-bold uppercase leading-[16.5px] tracking-[0.88px] text-ink ${className}`}
    >
      {children}
      <ArrowRight className="size-4 shrink-0" strokeWidth={1.5} aria-hidden />
    </Link>
  );
}