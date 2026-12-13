import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { NAV_LINKS } from "./navbar";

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
    <footer className="relative overflow-hidden bg-forest text-forest-foreground">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" aria-hidden />
      <div className="container-page relative grid grid-cols-2 gap-x-6 gap-y-12 py-16 md:grid-cols-[1.6fr_1fr_1fr] md:py-20">
        <div className="col-span-2 md:col-span-1">
          <Image src="/logoWhite.webp" width={800} height={199} alt="Velaga Advisors" className="h-auto w-[160px]" />
          <p className="mt-6 max-w-xs font-serif text-lg leading-snug text-forest-foreground/85">
            Portfolio architecture and personal stewardship for families and professionals.
          </p>
        </div>
        <div>
          <h2 className="eyebrow text-brass-light">Navigate</h2>
          <ul className="mt-4 space-y-1 text-sm">
            {[...NAV_LINKS, { href: "/client-hub", label: "Client Hub" }].map((link) => (
              <li key={link.href}>
                <FooterLink {...link} />
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="eyebrow text-brass-light">Disclosures</h2>
          <ul className="mt-4 space-y-1 text-sm">
            {LEGAL_LINKS.map((link) => (
              <li key={link.href}>
                <FooterLink {...link} />
              </li>
            ))}
          </ul>
        </div>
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
