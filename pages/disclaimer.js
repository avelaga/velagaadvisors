import Head from "next/head";

export default function Disclaimer() {
    return (
        <>
            <Head>
                <title>Velaga Advisors - Disclaimer</title>
                <meta property="title" content="Velaga Advisors" />
                <meta name="description" content="Important regulatory disclosures for Velaga Advisors LLC, a registered investment adviser." />
                <meta property="og:description" content="Important regulatory disclosures for Velaga Advisors LLC, a registered investment adviser." />
                <meta property="og:title" content="Velaga Advisors - Disclaimer" />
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
            <section className="container-page pt-6 pb-16 md:pt-20 md:pb-24">
                <h1 className="max-w-4xl font-serif text-4xl leading-[1.05] font-normal tracking-tight text-balance md:text-5xl lg:text-6xl">
                    Disclaimer
                </h1>
                <div className="mt-8 max-w-3xl space-y-6 text-lg leading-[1.75] text-foreground/80">
                    <p>
                        Velaga Advisors LLC is a Registered Investment Adviser offering investment management and financial planning services to clients and prospective clients in the state of Texas and in other jurisdictions where exempted. No advice may be rendered by Velaga Advisors LLC unless a client service agreement is in place.
                    </p>
                    <p>
                        This website is solely for informational purposes and should not be considered a solicitation or offer for the purchase or sale of any security. The information in this material is not intended as investment, tax or legal advice. Please consult professionals in those areas to discuss your individual situation. Past performance is no guarantee of future returns. Investing involves risk and possible loss of principal capital.
                    </p>
                </div>
            </section>
        </>
    );
}
