import Link from "next/link";

interface LogoProps {
  /** "dark" for light backgrounds (header), "light" for the dark footer. */
  variant?: "dark" | "light";
  /** The green full stop after "Logo!" (only used in the footer design). */
  showDot?: boolean;
  /** Set the size here: the wordmark scales with it (1em). Default is 27px. */
  className?: string;
}

export default function Logo({
  variant = "dark",
  showDot = false,
  className = "text-[27px]",
}: LogoProps) {
  const color = variant === "light" ? "text-white" : "text-ink";

  return (
    <Link
      href="/"
      aria-label="The Brief home"
      className={`flex items-center gap-[11px] ${color} ${className}`}
    >
      {/* The small rotated "THE" */}
      <span className="w-3.5 rotate-180 text-center font-sans text-[9px] font-semibold tracking-[1.26px]">
        THE
      </span>
      <span className="font-serif text-[1em] font-semibold leading-none tracking-[-0.06em]">
        Logo!
        {showDot && <span className="text-primary">.</span>}
      </span>
    </Link>
  );
}