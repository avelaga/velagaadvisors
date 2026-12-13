import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const LEGAL_LINKS = [
  { href: "/privacyPolicy.pdf", label: "Privacy Policy", external: true },
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "https://adviserinfo.sec.gov/firm/summary/329122", label: "Form ADV", external: true },
];

function FooterLink({ href, label, external }) {
  const className =
    "inline-flex items-center gap-1 py-1.5 text-forest-foreground/75 transition-colors hover:text-white";
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {label}
        <ArrowUpRight className="size-3.5 opacity-60" />
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {label}
    </Link>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[color-mix(in_oklab,var(--forest)_78%,black)] text-forest-foreground">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden />
      <div className="container-page relative grid h-28 content-center gap-1 text-sm lg:h-14 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
        <span className="text-forest-foreground/85">© {new Date().getFullYear()} Velaga Advisors LLC</span>
        <a
          href="https://abhi.work"
          target="_blank"
          rel="noopener noreferrer"
          className="order-last text-xs text-forest-foreground/50 transition-colors hover:text-forest-foreground lg:order-none"
        >
          Designed and developed by Abhi Velaga
        </a>
        <ul className="-mx-2 flex flex-wrap lg:justify-end">
          {LEGAL_LINKS.map((link) => (
            <li key={link.href} className="px-2">
              <FooterLink {...link} />
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
