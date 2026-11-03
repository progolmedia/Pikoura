import Image from "../ui/siteImage";
import Link from "next/link";

interface LogoProps {
  /** "dark" on the paper header, "light" on the dark footer. */
  variant?: "dark" | "light";
  showDot?: boolean;
  className?: string;
}

export default function Logo({ variant = "dark", className = "" }: LogoProps) {
  return (
    <Link href="/" aria-label="Pikoura home" className={`inline-flex items-center ${className}`}>
      <Image
        src={variant === "light" ? "/logo-light.png" : "/logo.png"}
        alt="Pikoura logo"
        width={148}
        height={46}
        priority
        className="h-23 w-auto"
      />
    </Link>
  );
}