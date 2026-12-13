import Head from "next/head";
import { useState, useEffect } from "react";
import { ArrowUpRight, Check, Lock } from "lucide-react";
import { client } from "@/tina/__generated__/client";
import { useTina, tinaField } from "tinacms/dist/react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";

export async function getStaticProps() {
    const res = await client.queries.clientHub({ relativePath: "client-hub.json" });
    return {
        props: {
            data: res.data,
            query: res.query,
            variables: res.variables,
        },
    };
}

// Bold runs inside the CMS's HTML body copy.
const richText = "[&_b]:font-semibold [&_b]:text-foreground [&_strong]:font-semibold [&_strong]:text-foreground";

export default function ClientHub(props) {
    const { data } = useTina({
        query: props.query,
        variables: props.variables,
        data: props.data,
    });
    const page = data.clientHub;

    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 768);
        check();
        window.addEventListener("resize", check);
        return () => window.removeEventListener("resize", check);
    }, []);

    return (
        <>
            <Head>
                <title>Velaga Advisors - Client Hub</title>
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
            <PageHeader eyebrow="For Clients" title="Client Hub">
                <p data-tina-field={tinaField(page, "intro")}>{page.intro}</p>
                {page.portals?.length > 0 && (
                    <nav className="mt-8 flex flex-wrap gap-2" aria-label="Platforms">
                        {page.portals.map((portal, i) => (
                            <a
                                key={i}
                                href={`#platform-${i + 1}`}
                                className="rounded-full border bg-card px-4 py-1.5 text-sm text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                            >
                                {portal.title}
                            </a>
                        ))}
                    </nav>
                )}
            </PageHeader>

            <div className="container-page space-y-8 py-16 md:space-y-10 md:py-24">
                {page.portals?.map((portal, i) => {
                    const href = portal.buttonUrlDesktop
                        ? (isMobile ? portal.buttonUrlMobile : portal.buttonUrlDesktop)
                        : portal.buttonUrl;
                    return (
                        <Card key={i} id={`platform-${i + 1}`} className="scroll-mt-28 overflow-hidden">
                            <div className="flex flex-col-reverse gap-6 border-b bg-background/60 p-6 sm:flex-row sm:items-center sm:justify-between md:p-10">
                                <div>
                                    <p className="eyebrow text-primary">Platform {String(i + 1).padStart(2, "0")}</p>
                                    <h2
                                        className="mt-4 font-serif text-3xl tracking-tight md:text-4xl"
                                        data-tina-field={tinaField(portal, "title")}
                                    >
                                        {portal.title}
                                    </h2>
                                </div>
                                <div className="flex h-16 w-44 shrink-0 items-center justify-center rounded-lg border bg-white p-2 shadow-sm">
                                    <img
                                        src={portal.image}
                                        alt={portal.alt}
                                        className="max-h-full max-w-full rounded object-contain"
                                        data-tina-field={tinaField(portal, "image")}
                                    />
                                </div>
                            </div>

                            <div className="space-y-8 p-6 md:p-10">
                                <p
                                    className={`max-w-4xl text-lg leading-relaxed text-muted-foreground ${richText}`}
                                    dangerouslySetInnerHTML={{ __html: portal.body1 }}
                                    data-tina-field={tinaField(portal, "body1")}
                                />
                                {portal.bullets?.length > 0 && (
                                    <ul className="grid gap-4 sm:grid-cols-2">
                                        {portal.bullets.map((bullet, j) => (
                                            <li
                                                key={j}
                                                className="flex gap-4 rounded-lg border bg-background p-5"
                                                data-tina-field={tinaField(bullet, "title")}
                                            >
                                                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent text-primary">
                                                    <Check className="size-3.5" strokeWidth={2.5} />
                                                </span>
                                                <div>
                                                    <h3 className="font-semibold">{(bullet.title || "").replace(/:\s*$/, "")}</h3>
                                                    <p className="mt-1 text-[0.95rem] leading-relaxed text-muted-foreground">{bullet.body}</p>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                                <p
                                    className={`max-w-4xl leading-relaxed text-muted-foreground ${richText}`}
                                    dangerouslySetInnerHTML={{ __html: portal.body2 }}
                                    data-tina-field={tinaField(portal, "body2")}
                                />
                            </div>

                            {portal.buttonTitle && (
                                <div className="flex flex-col gap-4 border-t bg-background/60 p-6 sm:flex-row sm:items-center sm:justify-between md:px-10">
                                    <p className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <Lock className="size-4 text-brass" />
                                        Opens the secure platform in a new tab
                                    </p>
                                    <Button asChild size="lg" className="h-auto min-h-12 py-3 whitespace-normal text-center">
                                        <a href={href} target="_blank" rel="noopener noreferrer" data-tina-field={tinaField(portal, "buttonTitle")}>
                                            {portal.buttonTitle}
                                            <ArrowUpRight />
                                        </a>
                                    </Button>
                                </div>
                            )}
                        </Card>
                    );
                })}
            </div>
        </>
    );
}
