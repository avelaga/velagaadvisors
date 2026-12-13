import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/insights", label: "Insights" },
  { href: "/about", label: "About" },
];

function isActive(pathname, href) {
  if (!pathname) return false;
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/70">
      <div className="container-page flex h-16 items-center justify-between md:h-20">
        <Link href="/" aria-label="Velaga Advisors home" className="shrink-0">
          <Image
            src="/logo.webp"
            width={800}
            height={191}
            priority
            alt="Velaga Advisors"
            className="h-auto w-[132px] md:w-[168px]"
          />
        </Link>

        {/* desktop */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {NAV_LINKS.map(({ href, label }) => {
            const active = isActive(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "eyebrow relative rounded-md px-4 py-3 text-foreground/70 transition-colors hover:text-foreground",
                  "after:absolute after:inset-x-4 after:bottom-1.5 after:h-px after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:after:scale-x-100",
                  active && "text-primary after:scale-x-100"
                )}
              >
                {label}
              </Link>
            );
          })}
          <Button asChild size="sm" className="ml-4">
            <Link href="/client-hub">
              Client Hub
              <ArrowUpRight />
            </Link>
          </Button>
        </nav>

        {/* mobile */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
              <Menu className="size-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="px-6 pt-6 pb-8">
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <Image src="/logo.webp" width={800} height={191} alt="Velaga Advisors" className="h-auto w-[132px]" />
            <nav className="mt-10 flex flex-col" aria-label="Mobile">
              {[...NAV_LINKS, { href: "/client-hub", label: "Client Hub" }].map(({ href, label }) => {
                const active = isActive(pathname, href);
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between border-b py-4 font-serif text-2xl tracking-tight transition-colors",
                      active ? "text-primary" : "text-foreground hover:text-primary"
                    )}
                  >
                    {label}
                    {active && <span className="size-1.5 rotate-45 bg-brass" aria-hidden />}
                  </Link>
                );
              })}
            </nav>
            <p className="mt-auto text-sm text-muted-foreground">
              Portfolio Architecture · Personal Stewardship
            </p>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
