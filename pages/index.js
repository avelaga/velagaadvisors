import Head from "next/head";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Handshake, Landmark, Receipt, ShieldCheck } from "lucide-react";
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
  { labelField: "whoWeServeBullet1Label", textField: "whoWeServeBullet1Text" },
  { labelField: "whoWeServeBullet2Label", textField: "whoWeServeBullet2Text" },
  { labelField: "whoWeServeBullet3Label", textField: "whoWeServeBullet3Text" },
  { labelField: "whoWeServeBullet4Label", textField: "whoWeServeBullet4Text" },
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
        <meta name="description" content="Velaga Advisors" />
        <meta name="og:description" content="Velaga Advisors" />
        <meta property="og:title" content="Velaga Advisors" />
        <meta property="og:site_name" content="Velaga Advisors" />
        <meta property="og:image" content="https://www.velagaadvisors.com/logoPreview.webp" />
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
        <div className="container-page grid items-center gap-14 py-16 md:py-24 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:py-28">
          <div>
            <p className="eyebrow flex items-center gap-3 text-primary">
              <span className="h-px w-8 bg-brass" aria-hidden />
              Velaga Advisors
            </p>
            <h1
              className="mt-6 font-serif text-5xl leading-[1.02] font-light tracking-tight text-balance md:text-6xl lg:text-7xl"
              data-tina-field={tinaField(home, "header")}
            >
              {home.header}
            </h1>
            <p
              className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-lg font-medium text-primary md:text-xl"
              data-tina-field={tinaField(home, "subheader")}
            >
              {subheaderParts.map((part, i) => (
                <span key={part} className="flex items-center gap-3">
                  {i > 0 && <span className="size-1.5 rotate-45 bg-brass" aria-hidden />}
                  {part}
                </span>
              ))}
            </p>
            <p
              className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-[1.2rem]"
              data-tina-field={tinaField(home, "bodyText")}
            >
              {home.bodyText}
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/about">
                  Meet the Founder
                  <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/insights">Read Our Insights</Link>
              </Button>
            </div>
          </div>
          <PracticeDiagram className="mx-auto w-full max-w-md lg:max-w-none" />
        </div>
      </section>

      {/* ---------- Why Choose Us ---------- */}
      <section className="border-y bg-card">
        <div className="container-page py-20 md:py-28">
          <SectionHeading
            eyebrow="Our Principles"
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
                  <div className="flex items-center justify-between">
                    <span className="flex size-11 items-center justify-center rounded-lg bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="size-5" strokeWidth={1.6} />
                    </span>
                    <span className="font-serif text-sm text-muted-foreground/70">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3
                    className="mt-7 font-serif text-xl leading-snug tracking-tight"
                    data-tina-field={tinaField(reason, "title")}
                  >
                    {reason.title}
                  </h3>
                  <p
                    className="mt-3 text-[0.97rem] leading-relaxed text-muted-foreground"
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
        <div className="container-page relative grid gap-14 py-20 md:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <SectionHeading
              inverse
              eyebrow="Clientele"
              title={home.whoWeServeHeader}
              titleProps={{ "data-tina-field": tinaField(home, "whoWeServeHeader") }}
            >
              <span data-tina-field={tinaField(home, "whoWeServeIntro")}>{home.whoWeServeIntro}</span>
            </SectionHeading>
            {home.whoWeServeFootnote && (
              <div className="mt-10 rounded-xl border border-white/15 bg-white/[0.04] p-6 backdrop-blur-sm">
                <p className="eyebrow text-brass-light">Engagement</p>
                <p
                  className="mt-3 leading-relaxed text-forest-foreground/85"
                  data-tina-field={tinaField(home, "whoWeServeFootnote")}
                >
                  {home.whoWeServeFootnote}
                </p>
              </div>
            )}
          </div>

          <ul className="divide-y divide-white/15 border-y border-white/15 self-center">
            {WHO_WE_SERVE.map((b, i) => (
              <li key={b.textField} className="grid grid-cols-[3rem_1fr] gap-4 py-7">
                <span className="pt-1 font-serif text-lg text-brass-light">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-serif text-2xl tracking-tight" data-tina-field={tinaField(home, b.labelField)}>
                    {home[b.labelField]}
                  </h3>
                  <p
                    className="mt-2 leading-relaxed text-forest-foreground/70 first-letter:uppercase"
                    data-tina-field={tinaField(home, b.textField)}
                  >
                    {stripLeadingDash(home[b.textField])}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Next steps ---------- */}
      <section className="container-page grid gap-5 py-20 md:grid-cols-2 md:py-24">
        <Link
          href="/about#start-a-conversation"
          className="group flex flex-col rounded-xl border bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg md:p-10"
        >
          <p className="eyebrow text-primary">Introductions</p>
          <h2 className="mt-5 font-serif text-3xl tracking-tight">Start a Conversation</h2>
          <p className="mt-3 max-w-md text-muted-foreground">
            New relationships begin through personal introductions and professional referrals.
          </p>
          <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary">
            How to reach us
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </span>
        </Link>
        <Link
          href="/client-hub"
          className="group flex flex-col rounded-xl border border-primary bg-primary p-8 text-primary-foreground transition-all duration-300 hover:-translate-y-1 hover:bg-forest hover:shadow-lg md:p-10"
        >
          <p className="eyebrow text-brass-light">Existing Clients</p>
          <h2 className="mt-5 font-serif text-3xl tracking-tight">Client Hub</h2>
          <p className="mt-3 max-w-md text-primary-foreground/75">
            Reporting, planning and custodial platforms, all in one place.
          </p>
          <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium">
            Open the Client Hub
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </Link>
      </section>
    </>
  );
}
