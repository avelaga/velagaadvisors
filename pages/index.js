import { Fragment } from "react";
import Head from "next/head";
import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, Building2, Handshake, Landmark, Receipt, ShieldCheck, Sprout, Users } from "lucide-react";
import { client } from "@/tina/__generated__/client";
import { useTina, tinaField } from "tinacms/dist/react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/page-header";
import { PracticeDiagram } from "@/components/practice-diagram";

export async function getStaticProps() {
  const res = await client.queries.home({ relativePath: "home.json" });
  return {
    props: {
      data: res.data,
      query: res.query,
      variables: res.variables,
    },
  };
}

// One icon per "Why Choose Us" card, in CMS order.
const REASON_ICONS = [ShieldCheck, Landmark, Receipt, Handshake];

const WHO_WE_SERVE = [
  { labelField: "whoWeServeBullet1Label", textField: "whoWeServeBullet1Text", icon: Users },
  { labelField: "whoWeServeBullet2Label", textField: "whoWeServeBullet2Text", icon: BriefcaseBusiness },
  { labelField: "whoWeServeBullet3Label", textField: "whoWeServeBullet3Text", icon: Building2 },
  { labelField: "whoWeServeBullet4Label", textField: "whoWeServeBullet4Text", icon: Sprout },
];

// The CMS copy starts each description with an em dash for the old inline
// "Label—text" layout; here the label sits on its own line.
const stripLeadingDash = (s) => (s || "").replace(/^[\s—–-]+/, "");

export default function Home(props) {
  const { data } = useTina({
    query: props.query,
    variables: props.variables,
    data: props.data,
  });
  const home = data.home;
  const subheaderParts = (home.subheader || "").split("|").map((s) => s.trim()).filter(Boolean);

  return (
    <>
      <Head>
        <title>Velaga Advisors</title>
        <meta property="title" content="Velaga Advisors" />
        <meta name="description" content="Velaga Advisors is a boutique investment office providing private wealth management: portfolio architecture, tax-optimized strategy, and financial planning for families." />
        <meta property="og:description" content="Velaga Advisors is a boutique investment office providing private wealth management: portfolio architecture, tax-optimized strategy, and financial planning for families." />
        <meta property="og:title" content="Velaga Advisors - Private Wealth Management" />
        <meta property="og:site_name" content="Velaga Advisors" />
        <meta property="og:image" content="https://www.velagaadvisors.com/og-image.png" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.webp" />
        {/* google tag */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-Y0GC6KBE56"></script>
        <script>
          {`
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments)}
                    gtag('js', new Date());

                    gtag('config', 'G-Y0GC6KBE56');
                    `}
        </script>
      </Head>

      {/* ---------- Hero ---------- */}
      <section className="bg-wash relative overflow-hidden">
        <div className="container-page grid items-start gap-14 pt-6 pb-16 md:pt-20 md:pb-24 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:pb-28">
          <div>
            <h1
              className="font-serif text-5xl leading-[1.02] font-normal tracking-tight text-balance md:text-6xl lg:text-7xl"
              data-tina-field={tinaField(home, "header")}
            >
              {home.header}
            </h1>
            <p
              className="mt-6 text-lg font-medium text-primary md:text-xl"
              data-tina-field={tinaField(home, "subheader")}
            >
              {subheaderParts.map((part, i) => (
                <Fragment key={part}>
                  {i > 0 && " "}
                  <span className="whitespace-nowrap">
                    {part}
                    {i < subheaderParts.length - 1 && (
                      <>
                        {" "}
                        <span className="font-serif font-normal text-brass-deep">&amp;</span>
                      </>
                    )}
                  </span>
                </Fragment>
              ))}
            </p>
            <p
              className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-[1.2rem]"
              data-tina-field={tinaField(home, "bodyText")}
            >
              {home.bodyText}
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href="/insights">
                  Read Our Insights
                  <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
                <Link href="/about#start-a-conversation">Start a Conversation</Link>
              </Button>
            </div>
          </div>
          <PracticeDiagram className="mx-auto w-full max-w-xs sm:max-w-md lg:max-w-none lg:self-center" />
        </div>
      </section>

      {/* ---------- Why Choose Us ---------- */}
      <section className="border-y bg-card">
        <div className="container-page py-20 md:py-28">
          <SectionHeading
            title={home.whyChooseUsHeader}
            titleProps={{ "data-tina-field": tinaField(home, "whyChooseUsHeader") }}
          />
          <div className="mt-12 grid gap-5 md:mt-16 md:grid-cols-2 xl:grid-cols-4">
            {home.reasons?.map((reason, i) => {
              const Icon = REASON_ICONS[i % REASON_ICONS.length];
              return (
                <Card
                  key={i}
                  className="group relative bg-background p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="size-5" strokeWidth={1.6} />
                    </span>
                    <h3
                      className="font-serif text-xl leading-snug tracking-tight"
                      data-tina-field={tinaField(reason, "title")}
                    >
                      {reason.title}
                    </h3>
                  </div>
                  <p
                    className="mt-5 text-[0.97rem] leading-relaxed text-muted-foreground"
                    data-tina-field={tinaField(reason, "body")}
                  >
                    {reason.body}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- Who We Serve ---------- */}
      <section className="relative overflow-hidden bg-forest text-forest-foreground">
        <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(70%_80%_at_0%_0%,black,transparent)]" aria-hidden />
        <div className="container-page relative py-20 md:py-28">
          <SectionHeading
            inverse
            className="max-w-none"
            title={home.whoWeServeHeader}
            titleProps={{ "data-tina-field": tinaField(home, "whoWeServeHeader") }}
          >
            <p data-tina-field={tinaField(home, "whoWeServeIntro")}>{home.whoWeServeIntro}</p>
          </SectionHeading>

          <ul className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 md:mt-16 lg:grid-cols-4 lg:gap-x-12">
            {WHO_WE_SERVE.map(({ icon: Icon, ...b }) => (
              <li key={b.textField}>
                <div className="flex items-center gap-4 lg:h-14">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-white/10 text-brass-light">
                    <Icon className="size-5" strokeWidth={1.6} />
                  </span>
                  <h3 className="font-serif text-xl leading-snug tracking-tight md:text-2xl lg:text-xl" data-tina-field={tinaField(home, b.labelField)}>
                    {home[b.labelField]}
                  </h3>
                </div>
                <p
                  className="mt-5 leading-relaxed text-forest-foreground/70 first-letter:uppercase"
                  data-tina-field={tinaField(home, b.textField)}
                >
                  {stripLeadingDash(home[b.textField])}
                </p>
              </li>
            ))}
          </ul>

          {home.whoWeServeFootnote && (
            <p
              className="mt-14 text-sm leading-relaxed text-pretty text-forest-foreground/70 md:mt-16"
              data-tina-field={tinaField(home, "whoWeServeFootnote")}
            >
              {home.whoWeServeFootnote}
            </p>
          )}
        </div>
      </section>

    </>
  );
}
