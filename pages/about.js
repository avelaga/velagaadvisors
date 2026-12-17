import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { Award, GraduationCap, Mail, ShieldCheck } from "lucide-react";
import { client } from "@/tina/__generated__/client";
import { useTina, tinaField } from "tinacms/dist/react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { SectionHeading } from "@/components/page-header";

export async function getStaticProps() {
    const res = await client.queries.about({ relativePath: "about.json" });
    return {
        props: {
            data: res.data,
            query: res.query,
            variables: res.variables,
        },
    };
}

const paragraphs = (value) => (value || "").split(/\n\n+/).filter(Boolean);

// Splits a string into text and links: email addresses become mailto links and
// "Client Hub" links to the Client Hub page, so copy edited in Tina stays linked.
const EMAIL_PATTERN = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;
const LINK_PATTERN = /([A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}|Client Hub)/gi;
const linkClass = "font-medium text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary";

function LinkedText({ value }) {
    return (value || "").split(LINK_PATTERN).map((part, i) => {
        if (i % 2 === 0) return part;
        if (part.includes("@")) {
            return <a key={i} href={`mailto:${part}`} className={linkClass}>{part}</a>;
        }
        return <Link key={i} href="/client-hub" className={linkClass}>{part}</Link>;
    });
}

// Blank-line-separated paragraphs, with emails and "Client Hub" linked.
function LinkedParagraphs({ value }) {
    return paragraphs(value).map((part, i) => (
        <p key={i}><LinkedText value={part} /></p>
    ));
}

// Degrees get a cap, everything else (certifications, exams) an award.
const credentialIcon = (line) => (/^(MS|MBA|BS|BA|PhD|MA)\b/.test(line) ? GraduationCap : Award);

export default function About(props) {
    const { data } = useTina({
        query: props.query,
        variables: props.variables,
        data: props.data,
    });
    const about = data.about;
    // The button uses an address written in the copy if there is one, else the intro inbox.
    const contactEmail = (about.contactBody || "").match(EMAIL_PATTERN)?.[0] || "intro@velagaadvisors.com";

    return (
        <>
            <Head>
                <title>Velaga Advisors - About</title>
                <meta property="title" content="Velaga Advisors" />
                <meta name="description" content="Meet Krishna Velaga, Founder and Chief Investment Officer of Velaga Advisors, a boutique private wealth management firm serving a limited number of families." />
                <meta property="og:description" content="Meet Krishna Velaga, Founder and Chief Investment Officer of Velaga Advisors, a boutique private wealth management firm serving a limited number of families." />
                <meta property="og:title" content="Velaga Advisors - About" />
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
            <div className="container-page pt-6 pb-16 md:pt-20 md:pb-24">
            <h1
                className="max-w-4xl font-serif text-4xl leading-[1.05] font-normal tracking-tight text-balance md:text-5xl lg:text-6xl"
                data-tina-field={tinaField(about, "pageHeader")}
            >
                {about.pageHeader}
            </h1>

            {about.members?.map((member, index) => (
                <section key={index} className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-[minmax(0,340px)_1fr] lg:gap-20">
                    <aside className="lg:self-start">
                        <figure className="max-w-[340px]">
                            <div className="relative">
                                <Image
                                    src={member.image}
                                    width={800}
                                    height={800}
                                    className="h-auto w-full rounded-xl border bg-muted object-cover shadow-lg shadow-forest/10"
                                    alt={member.imageAlt}
                                    data-tina-field={tinaField(member, "image")}
                                />
                            </div>
                            {member.photoCredit ? (
                                <figcaption className="mt-4 text-xs text-muted-foreground" data-tina-field={tinaField(member, "photoCredit")}>
                                    {member.photoCredit}
                                </figcaption>
                            ) : null}
                        </figure>
                        {member.education?.length > 0 && (
                            <Card className="mt-8 p-6">
                                <p className="eyebrow text-primary">Education &amp; Credentials</p>
                                <ul className="mt-5 space-y-4" data-tina-field={tinaField(member, "education")}>
                                    {member.education.map((line, i) => {
                                        const Icon = credentialIcon(line);
                                        return (
                                            <li key={i} className="flex gap-3 text-[0.95rem] leading-snug">
                                                <Icon className="mt-0.5 size-4 shrink-0 text-brass" strokeWidth={1.75} />
                                                <span>{line}</span>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </Card>
                        )}
                    </aside>

                    <article>
                        <h2
                            className="font-serif text-3xl leading-tight tracking-tight text-balance md:text-[2.6rem]"
                            data-tina-field={tinaField(member, "sectionTitle")}
                        >
                            {member.sectionTitle}
                        </h2>
                        <div className="mt-5 flex flex-col gap-1 text-lg sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3">
                            <span className="font-semibold" data-tina-field={tinaField(member, "name")}>{member.name}</span>
                            <span className="hidden size-1.5 rotate-45 bg-brass sm:inline-block" aria-hidden />
                            <span className="text-primary" data-tina-field={tinaField(member, "role")}>{member.role}</span>
                        </div>
                        <Separator className="my-8" />
                        <div
                            className="space-y-6 text-lg leading-[1.75] text-foreground/80"
                            data-tina-field={tinaField(member, "bio")}
                        >
                            {paragraphs(member.bio).map((p, i) => <p key={i}>{p}</p>)}
                        </div>
                    </article>
                </section>
            ))}
            </div>

            <section id="start-a-conversation" className="scroll-mt-24 border-t bg-card">
                <div className="container-page py-20 md:py-28">
                    <SectionHeading
                        title={about.contactHeader}
                        titleProps={{ "data-tina-field": tinaField(about, "contactHeader") }}
                    />
                    {/* The title sits above both columns so the card lines up
                        with the first paragraph. */}
                    <div className="mt-6 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
                        <div>
                            <div
                                className="space-y-5 text-lg leading-relaxed text-muted-foreground"
                                data-tina-field={tinaField(about, "contactBody")}
                            >
                                <LinkedParagraphs value={about.contactBody} />
                            </div>
                            <Button asChild size="lg" className="mt-9">
                                <a href={`mailto:${contactEmail}`}>
                                    <Mail />
                                    {contactEmail}
                                </a>
                            </Button>
                        </div>

                        <Card className="self-start bg-background p-8">
                            <div className="flex items-center gap-4">
                                <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                                    <ShieldCheck className="size-5" strokeWidth={1.6} />
                                </span>
                                <h3
                                    className="font-serif text-2xl tracking-tight"
                                    data-tina-field={tinaField(about, "discretionHeader")}
                                >
                                    {about.discretionHeader}
                                </h3>
                            </div>
                            <div
                                className="mt-5 space-y-4 leading-relaxed text-muted-foreground"
                                data-tina-field={tinaField(about, "discretionBody")}
                            >
                                <LinkedParagraphs value={about.discretionBody} />
                            </div>
                        </Card>
                    </div>
                </div>
            </section>
        </>
    );
}
