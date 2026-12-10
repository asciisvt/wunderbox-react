// biome-ignore-all lint/security/noDangerouslySetInnerHtml: MarkdownIt renders local Markdown with raw HTML disabled.
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import MainNav from "@/app/_components/navigation/MainNav";
import { getPostBySlug, getPostSlugs } from "@/lib/BlogTools";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export default async function Post(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  if (!getPostSlugs().includes(slug)) {
    notFound();
  }

  const { data, content } = getPostBySlug(slug);
  const date = data.date ? new Date(data.date) : null;
  const validDate = date && !Number.isNaN(date.getTime()) ? date : null;

  return (
    <div className="font-nunito text-parchment-100">
      <MainNav />
      <main>
        <header className="border-onyx-900 bg-parchment-100 text-onyx-900 relative border-b-4 px-6 pt-10 pb-12 sm:px-10 lg:px-16 lg:pt-14 lg:pb-16">
          <div className="mx-auto max-w-5xl">
            <Link
              href="/blog"
              className="focus-visible:outline-rosy-copper-500 inline-flex items-center gap-2 text-sm font-extrabold tracking-widest uppercase transition-transform hover:-translate-x-1 focus-visible:outline-4 focus-visible:outline-offset-4"
            >
              <span aria-hidden="true">←</span> All posts
            </Link>

            <div className="mt-10">
              <span className="border-onyx-900 bg-rosy-copper-500 text-parchment-100 inline-block -rotate-2 border-2 px-3 py-1 text-xs font-extrabold tracking-[0.2em] uppercase">
                {data.category || "From the blog"}
              </span>
              <h1 className="font-fredoka mt-5 text-5xl leading-[0.95] font-semibold tracking-tight sm:text-6xl lg:text-7xl">
                {data.title}
                <span className="text-rosy-copper-500">.</span>
              </h1>
              {data.description && (
                <p className="mt-5 max-w-3xl text-lg leading-relaxed font-semibold sm:text-xl">
                  {data.description}
                </p>
              )}
              <div className="font-oswald mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-bold tracking-[0.15em] uppercase">
                {data.author && <span>By {data.author}</span>}
                {validDate && (
                  <time dateTime={validDate.toISOString()}>
                    {dateFormatter.format(validDate)}
                  </time>
                )}
              </div>
            </div>
          </div>
        </header>

        <article className="mx-auto max-w-5xl px-6 py-10 sm:px-10 sm:py-14 lg:px-16">
          <div className="border-onyx-900 bg-parchment-200 relative aspect-[16/9] overflow-hidden border-4 shadow-[10px_12px_0_var(--color-rosy-copper-500)]">
            <Image
              src={data.image}
              alt={data.title}
              fill
              unoptimized
              sizes="(min-width: 1024px) 896px, (min-width: 640px) calc(100vw - 80px), calc(100vw - 48px)"
              className="object-cover"
              priority
            />
          </div>

          <div
            className="bg-parchment-100 text-onyx-900 mt-12 border-4 border-onyx-900 p-6 text-lg leading-relaxed shadow-[8px_8px_0_var(--color-banana-cream-400)] sm:p-10 sm:text-xl [&_a]:font-bold [&_a]:text-rosy-copper-600 [&_a]:underline [&_a]:decoration-2 [&_a]:underline-offset-4 [&_a:hover]:text-rosy-copper-800 [&_blockquote]:my-8 [&_blockquote]:border-l-4 [&_blockquote]:border-rosy-copper-500 [&_blockquote]:pl-5 [&_blockquote]:font-semibold [&_h1]:font-fredoka [&_h1]:my-8 [&_h1]:text-4xl [&_h1]:font-semibold [&_h2]:font-fredoka [&_h2]:mt-10 [&_h2]:mb-4 [&_h2]:text-3xl [&_h2]:font-semibold [&_h3]:font-fredoka [&_h3]:mt-8 [&_h3]:mb-3 [&_h3]:text-2xl [&_h3]:font-semibold [&_li]:my-2 [&_ol]:my-6 [&_ol]:list-decimal [&_ol]:pl-7 [&_p]:my-5 [&_strong]:font-extrabold [&_ul]:my-6 [&_ul]:list-disc [&_ul]:pl-7"
            dangerouslySetInnerHTML={{ __html: content }}
          />

          <div className="mt-10 flex justify-center">
            <Link
              href="/blog"
              className="border-onyx-900 bg-parchment-100 text-onyx-900 focus-visible:outline-rosy-copper-500 border-2 px-5 py-3 text-sm font-extrabold tracking-widest uppercase shadow-[4px_4px_0_var(--color-rosy-copper-500)] transition-transform hover:-translate-y-1 focus-visible:outline-4 focus-visible:outline-offset-4"
            >
              Back to the blog
            </Link>
          </div>
        </article>
      </main>
    </div>
  );
}

// Needed to generate static paths for Next.js to pre-render blog posts at build time
export function generateStaticParams() {
  const slugs = getPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  if (!getPostSlugs().includes(slug)) {
    notFound();
  }

  const { data } = getPostBySlug(slug);
  return {
    title: `${data.title} | wunderbox.games`,
    description: data.description,
  };
}
