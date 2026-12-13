import Head from "next/head";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { formatDate, getAllPosts, listMeta, listExcerpt } from "@/data/insights";
import { client } from "@/tina/__generated__/client";
import { useTina, tinaField } from "tinacms/dist/react";
import { TinaMarkdown } from "tinacms/dist/rich-text";

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/page-header";

export async function getStaticProps() {
  // Oldest first, so the series reads in the order it was written.
  const posts = (await getAllPosts()).reverse();
  const res = await client.queries.insightsPage({ relativePath: "insights.json" });
  return {
    props: {
      posts,
      data: res.data,
      query: res.query,
      variables: res.variables,
    },
  };
}

function Tags({ tags, max = 3 }) {
  if (!tags?.length) return null;
  const shown = tags.slice(0, max);
  return (
    <div className="flex flex-wrap gap-1.5">
      {shown.map((tag) => (
        <Badge key={tag}>{tag}</Badge>
      ))}
      {tags.length > max && <Badge variant="outline">+{tags.length - max}</Badge>}
    </div>
  );
}

function ReadMore({ className }) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-sm font-medium text-primary", className)}>
      Read article
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
    </span>
  );
}

// The first post (or first match for a filter), given a wide card.
// Large lead card for the first post. Unused for now: every post renders as a
// PostCard, but it is kept so a featured slot can be brought back.
function FeaturedPost({ post }) {
  return (
    <Link
      href={`/insights/${post.slug}`}
      className="group grid overflow-hidden rounded-xl border bg-card transition-all duration-300 hover:border-primary/30 hover:shadow-lg lg:grid-cols-[1.1fr_0.9fr]"
    >
      {post.og_image && (
        <img src={post.og_image} alt="" className="aspect-[16/9] w-full object-cover lg:order-2 lg:aspect-auto lg:h-full" />
      )}
      <div className={cn("flex flex-col p-6 sm:p-8 md:p-10", !post.og_image && "lg:col-span-2 lg:grid lg:grid-cols-[1.1fr_0.9fr] lg:gap-12")}>
        <div>
          <h2 className="font-serif text-2xl leading-tight tracking-tight text-balance transition-colors group-hover:text-primary sm:text-3xl md:text-4xl">
            {post.title}
          </h2>
          {post.subtitle && <p className="mt-4 text-lg text-muted-foreground">{post.subtitle}</p>}
        </div>
        <div className="mt-6 flex flex-col lg:mt-0">
          <Tags tags={post.tags} max={5} />
          {listExcerpt(post) && (
            <p className="mt-5 leading-relaxed text-muted-foreground">{listExcerpt(post)}</p>
          )}
          <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
            <span className="text-sm text-muted-foreground">{listMeta(post)}</span>
            <ReadMore />
          </div>
        </div>
      </div>
    </Link>
  );
}

function PostCard({ post }) {
  return (
    <Link
      href={`/insights/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg"
    >
      {post.og_image && <img src={post.og_image} alt="" className="aspect-[16/9] w-full object-cover" />}
      <div className="flex flex-1 flex-col p-7">
        <Tags tags={post.tags} />
        <h3 className="mt-5 font-serif text-xl leading-snug tracking-tight text-balance transition-colors group-hover:text-primary">
          {post.title}
        </h3>
        {post.subtitle && <p className="mt-2 text-[0.95rem] text-muted-foreground">{post.subtitle}</p>}
        {listExcerpt(post) && (
          <p className="mt-4 line-clamp-3 text-[0.95rem] leading-relaxed text-muted-foreground">{listExcerpt(post)}</p>
        )}
        <div className="mt-auto pt-7">
          <div className="flex items-center justify-between gap-4 border-t pt-5">
            <span className="text-sm text-muted-foreground">
              {post.author && <span className="block">{post.author}</span>}
              {post.created_at && <span className="mt-1 block">{formatDate(post.created_at)}</span>}
            </span>
            <ArrowRight className="size-4 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function Insights({ posts, query, variables, data: tinaData }) {
  const { data } = useTina({ query, variables, data: tinaData });
  const page = data.insightsPage;

  const [activeTag, setActiveTag] = useState(null);

  // Unique tags across all posts, in first-seen order.
  const allTags = useMemo(() => {
    const seen = [];
    for (const post of posts) {
      for (const tag of post.tags || []) {
        if (!seen.includes(tag)) seen.push(tag);
      }
    }
    return seen;
  }, [posts]);

  const filteredPosts = activeTag
    ? posts.filter((post) => (post.tags || []).includes(activeTag))
    : posts;

  const setTag = (tag) =>
    setActiveTag((current) => (current === tag ? null : tag));

  const chip = (active) =>
    cn(
      "shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/40 outline-none",
      active
        ? "border-primary bg-primary text-primary-foreground"
        : "bg-card text-foreground/80 hover:border-primary/40 hover:text-primary"
    );

  return (
    <>
      <Head>
        <title>Velaga Advisors - Insights</title>
        <meta property="title" content="Velaga Advisors" />
        <meta name="description" content="Insights from Velaga Advisors" />
        <meta property="og:description" content="Insights from Velaga Advisors" />
        <meta property="og:title" content="Velaga Advisors - Insights" />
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

      <PageHeader
        title={page.title}
        titleProps={{ "data-tina-field": tinaField(page, "title") }}
      >
        <div
          className="space-y-4 [&_strong]:font-semibold [&_strong]:text-foreground"
          data-tina-field={tinaField(page, "intro")}
        >
          <TinaMarkdown content={page.intro} />
        </div>
      </PageHeader>

      <section className="container-page py-12 md:py-16">
        {allTags.length > 0 && (
          <div
            className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 [mask-image:linear-gradient(to_right,black_85%,transparent)] [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0 sm:[mask-image:none] [&::-webkit-scrollbar]:hidden"
            role="group"
            aria-label="Filter by topic"
          >
            <button type="button" onClick={() => setActiveTag(null)} aria-pressed={!activeTag} className={chip(!activeTag)}>
              All topics
            </button>
            {allTags.map((tag) => (
              <button
                type="button"
                key={tag}
                onClick={() => setTag(tag)}
                aria-pressed={activeTag === tag}
                className={chip(activeTag === tag)}
              >
                {tag}
              </button>
            ))}
          </div>
        )}

        <p className="mt-8 text-sm text-muted-foreground">
          {filteredPosts.length} {filteredPosts.length === 1 ? "article" : "articles"}
          {activeTag && <> in <span className="text-foreground">{activeTag}</span></>}
        </p>

        {filteredPosts.length > 0 ? (
          <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="mt-5 rounded-xl border border-dashed bg-card px-6 py-16 text-center">
            <p className="font-serif text-2xl">
              {activeTag ? "No articles match this topic." : "No articles yet."}
            </p>
            {activeTag && (
              <button type="button" onClick={() => setActiveTag(null)} className="mt-4 text-sm font-medium text-primary hover:underline">
                Clear filter
              </button>
            )}
          </div>
        )}
      </section>
    </>
  );
}
