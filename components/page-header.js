import { cn } from "@/lib/utils";

// Top-of-page band shared by the inner pages: eyebrow, serif title, optional lede.
export function PageHeader({ eyebrow, title, titleProps, children, className }) {
  return (
    <section className={cn("bg-wash relative overflow-hidden border-b", className)}>
      <div className="container-page py-14 md:py-20">
        {eyebrow && (
          <p className="eyebrow flex items-center gap-3 text-primary">
            <span className="h-px w-8 bg-brass" aria-hidden />
            {eyebrow}
          </p>
        )}
        <h1
          className={cn(
            "max-w-4xl font-serif text-4xl leading-[1.05] font-normal tracking-tight text-balance md:text-5xl lg:text-6xl",
            eyebrow && "mt-5"
          )}
          {...titleProps}
        >
          {title}
        </h1>
        {children && <div className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">{children}</div>}
      </div>
    </section>
  );
}

// Heading block used at the top of a section.
export function SectionHeading({ eyebrow, title, titleProps, children, className, inverse = false }) {
  return (
    <div className={cn("max-w-2xl", className)}>
      {eyebrow && (
        <p className={cn("eyebrow flex items-center gap-3", inverse ? "text-brass-light" : "text-primary")}>
          <span className={cn("h-px w-8", inverse ? "bg-brass-light/70" : "bg-brass")} aria-hidden />
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "font-serif text-3xl leading-tight font-normal tracking-tight text-balance md:text-4xl lg:text-[2.75rem]",
          eyebrow && "mt-5"
        )}
        {...titleProps}
      >
        {title}
      </h2>
      {children && (
        <div className={cn("mt-5 text-lg leading-relaxed", inverse ? "text-forest-foreground/75" : "text-muted-foreground")}>
          {children}
        </div>
      )}
    </div>
  );
}
