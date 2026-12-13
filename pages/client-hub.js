import Head from "next/head";
import { useState, useEffect } from "react";
import { ArrowUpRight, Lock } from "lucide-react";
import { client } from "@/tina/__generated__/client";
import { useTina, tinaField } from "tinacms/dist/react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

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
            <div className="container-page pt-14 pb-16 md:pt-20 md:pb-24">
                <h1 className="max-w-4xl font-serif text-4xl leading-[1.05] font-normal tracking-tight text-balance md:text-5xl lg:text-6xl">
                    Client Hub
                </h1>
                <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground" data-tina-field={tinaField(page, "intro")}>
                    {page.intro}
                </p>

                <div className="mt-12 space-y-8 md:mt-16 md:space-y-10">
                {page.portals?.map((portal, i) => {
                    const href = portal.buttonUrlDesktop
                        ? (isMobile ? portal.buttonUrlMobile : portal.buttonUrlDesktop)
                        : portal.buttonUrl;
                    return (
                        <Card key={i} className="overflow-hidden">
                            <div className="flex flex-col-reverse gap-6 border-b bg-background/60 p-5 sm:flex-row sm:items-center sm:justify-between md:p-10">
                                <div>
                                    <h2
                                        className="font-serif text-3xl tracking-tight md:text-4xl"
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

                            <div className="space-y-8 p-5 md:p-10">
                                <p
                                    className={`max-w-4xl text-lg leading-relaxed text-muted-foreground ${richText}`}
                                    dangerouslySetInnerHTML={{ __html: portal.body1 }}
                                    data-tina-field={tinaField(portal, "body1")}
                                />
                                {portal.bullets?.length > 0 && (
                                    <ul className="grid gap-x-10 sm:grid-cols-2">
                                        {portal.bullets.map((bullet, j) => (
                                            <li
                                                key={j}
                                                className="flex gap-4 border-t py-5"
                                                data-tina-field={tinaField(bullet, "title")}
                                            >
                                                <span className="mt-[0.55rem] size-1.5 shrink-0 rotate-45 bg-brass" aria-hidden />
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
                                <div className="flex flex-col gap-4 border-t bg-background/60 p-5 sm:flex-row sm:items-center sm:justify-between md:px-10">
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
            </div>
        </>
    );
}
