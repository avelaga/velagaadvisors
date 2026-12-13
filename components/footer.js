import Image from "next/image";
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
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" aria-hidden />
      <div className="container-page relative flex flex-col gap-8 py-14 md:flex-row md:items-center md:justify-between md:py-16">
        <Image src="/logoWhite.webp" width={800} height={199} alt="Velaga Advisors" className="h-auto w-[160px]" />
        <ul className="flex flex-wrap gap-x-8 gap-y-1 text-sm">
          {LEGAL_LINKS.map((link) => (
            <li key={link.href}>
              <FooterLink {...link} />
            </li>
          ))}
        </ul>
      </div>
      <div className="relative border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-forest-foreground/55 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Velaga Advisors LLC. All rights reserved.</span>
          <a href="https://abhi.work" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-forest-foreground">
            Designed and developed by Abhi Velaga
          </a>
        </div>
      </div>
    </footer>
  );
}
