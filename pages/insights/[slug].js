import Head from "next/head";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { getPost, getAllSlugs, postMeta, postExcerpt } from "@/data/insights";
import { isFullDocument, preparePostHtml, POST_SCOPE } from "@/data/postHtml";
import { absoluteUrl } from "@/data/site";

// A post written in the CMS's HTML mode is a complete <!DOCTYPE html> document
// with its own global <style> block. It is taken apart at build time so it can
// be rendered as real page markup — its stylesheet rewritten to reach no further
// than the post container. It used to render in an iframe, which contained the
// CSS but also hid the entire article body from search engines.
function PostDocument({ doc }) {
  const scriptHost = useRef(null);

  useEffect(() => {
    const host = scriptHost.current;
    if (!host || !doc.scripts.length) return;

    // Markup injected as a string never runs its own <script> tags, so the
    // article's charts and calculators are replayed here in source order,
    // waiting on each external script before the inline code that uses it.
    let cancelled = false;

    (async () => {
      for (const script of doc.scripts) {
        if (cancelled) return;
        const el = document.createElement("script");
        if (script.src) {
          await new Promise((done) => {
            el.src = script.src;
            el.async = false;
            el.onload = done;
            el.onerror = done;
            host.appendChild(el);
          });
        } else {
          el.textContent = script.code;
          host.appendChild(el);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [doc]);

  return (
    <>
      <Head>
        {doc.stylesheets.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
        <style key="post-css" dangerouslySetInnerHTML={{ __html: doc.css }} />
      </Head>
      <div className={POST_SCOPE} dangerouslySetInnerHTML={{ __html: doc.html }} />
      <div ref={scriptHost} hidden />
    </>
  );
}

export async function getStaticPaths() {
  return {
    paths: (await getAllSlugs()).map((slug) => ({ params: { slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const post = await getPost(params.slug);
  if (!post) return { notFound: true };

  // Only the prepared parts are serialized for a full document — shipping the
  // raw source as well would put the whole article in the page twice.
  if (isFullDocument(post.content)) {
    const { content, ...meta } = post;
    return { props: { post: meta, doc: preparePostHtml(content) } };
  }

  return { props: { post, doc: null } };
}

export default function InsightPost({ post, doc }) {
  const canonical = absoluteUrl(`/insights/${post.slug}`);

  return (
    <>
      <Head>
        <title>{`Velaga Advisors - ${post.title}`}</title>
        <meta property="title" content={post.title} />
        {/* A private post is shared by link only: kept out of search, and its
            preview text left out of the page so link unfurls don't show it. */}
        {post.private ? (
          <meta name="robots" content="noindex, nofollow" />
        ) : (
          <>
            <meta name="description" content={postExcerpt(post)} />
            <meta name="og:description" content={postExcerpt(post)} />
          </>
        )}
        <meta property="og:title" content={post.title} />
        <meta property="og:site_name" content="Velaga Advisors" />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content={absoluteUrl(post.og_image || "/logoPreview.webp")} />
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

      <div className="bg-card">
        <header className="bg-wash border-b">
          <div className="container-page py-12 md:py-16">
            <Link
              href="/insights"
              className="eyebrow inline-flex items-center gap-2 text-primary transition-colors hover:text-forest"
            >
              <ArrowLeft className="size-3.5" />
              All insights
            </Link>
            <div className="max-w-4xl">
              {post.tags?.length > 0 && (
                <div className="mt-8 flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>
              )}
              <h1 className="mt-6 font-serif text-4xl leading-[1.08] tracking-tight text-balance md:text-5xl lg:text-[3.5rem]">
                {post.title}
              </h1>
              {post.subtitle && (
                <p className="mt-5 text-xl leading-relaxed text-muted-foreground md:text-2xl">{post.subtitle}</p>
              )}
              {postMeta(post) && (
                <p className="mt-8 flex items-center gap-3 text-sm text-muted-foreground">
                  <span className="size-1.5 rotate-45 bg-brass" aria-hidden />
                  {postMeta(post)}
                </p>
              )}
            </div>
          </div>
        </header>

        <div className="container-page py-12 md:py-16">
          {doc ? (
            <PostDocument doc={doc} />
          ) : (
            <div className="max-w-3xl">
              {post.og_image && (
                <img src={post.og_image} alt={post.title} className="mb-10 w-full rounded-xl border object-cover" />
              )}
              <div
                className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:font-normal prose-headings:tracking-tight prose-a:text-primary prose-a:decoration-primary/30 prose-a:underline-offset-4 prose-blockquote:border-l-brass prose-blockquote:font-serif prose-blockquote:font-light prose-strong:text-foreground prose-img:rounded-xl"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            </div>
          )}

          <Separator className="mt-16" />
          <Link
            href="/insights"
            className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary"
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
            Back to all insights
          </Link>
        </div>
      </div>
    </>
  );
}
