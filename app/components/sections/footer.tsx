import Link from "next/link";
import Logo from "../ui/logo";
import { FOOTER_COLUMNS } from "../../lib/navigation";

export default function Footer() {
  return (
    <footer className="bg-footer">
      {/* Top part: brand + link columns */}
      <div className="mx-auto max-w-[1059px] px-3.5 py-[60px] lg:px-5 lg:py-[75px]">
        <div className="grid gap-[55px] lg:grid-cols-[383px_1fr] lg:gap-20">
          <div>
            <Logo variant="light" showDot className="text-2xl lg:text-[27px]" />
            <p className="max-w-[300px] pb-[25px] pt-[22px] font-serif text-2xl leading-[30px] text-footer-tagline lg:pb-[55px]">
              Independent research for the decisions that shape everyday life.
            </p>
            {/* <p className="text-[9px] uppercase tracking-[0.9px] text-footer-note">
              Made with rigor in New York.
            </p> */}
          </div>

          {/* Mobile: 2 columns (Company wraps to row 2). Desktop: 3 columns. */}
          <div className="grid grid-cols-2 gap-[45px] lg:grid-cols-3">
            {FOOTER_COLUMNS.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h3 className="pb-2 text-[9px] font-bold uppercase tracking-[1.26px] text-footer-label">
                  {column.title}
                </h3>
                <ul className="mt-3.5 flex flex-col gap-3.5">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-xs leading-[18px] text-footer-fg transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mx-auto max-w-[1059px] px-3.5 lg:px-5">
        <div className="grid gap-2.5 border-t border-footer-line py-5 text-[8px] uppercase leading-[12px] tracking-[0.56px] text-footer-meta lg:min-h-[75px] lg:grid-cols-[1fr_2fr_1fr] lg:items-center lg:py-0">
          <p>© 2026 The Brief Media, Inc.</p>
          <p className="lg:text-center">
            The content on this site is for informational purposes only and is
            not a substitute for professional medical advice.
          </p>
          <p className="lg:text-right">US · EN</p>
        </div>
      </div>
    </footer>
  );
}
