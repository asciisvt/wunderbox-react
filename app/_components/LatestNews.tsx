import { Icon } from "@iconify-icon/react";
import Image from "next/image";
import Link from "next/link";
import { getPostBySlug, getPostSlugs } from "@/lib/BlogTools";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "2-digit",
  year: "numeric",
  timeZone: "UTC",
});

export default function LatestNews() {
  const slugs = getPostSlugs();

  return (
    <div
      id="development-logs"
      className="text-parchment-100 font-nunito mx-8 my-6 flex flex-col gap-4"
    >
      <div className="flex items-center justify-between">
        <h2 className="bg-parchment-100 text-onyx-900 flex items-center px-8 py-2 text-3xl font-extrabold tracking-wide">
          <Icon
            icon="reicon:pen-writing-filled"
            className="text-rosy-copper-500 mr-4 inline-block"
          ></Icon>
          development logs
        </h2>
        <hr className="border-parchment-100 flex-1 border-2" />
        <Link
          className="text-parchment-100 bg-rosy-copper-500 px-8 py-2 text-xl font-bold"
          href="/blog"
        >
          view all posts
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 xl:grid-cols-6">
        {slugs.map((slug) => (
          <NewsItem key={slug} slug={slug} />
        ))}
      </div>
    </div>
  );
}

function NewsItem({ slug }: { slug: string }) {
  const { data } = getPostBySlug(slug);
  const date = data.date ? new Date(data.date) : null;
  const validDate = date && !Number.isNaN(date.getTime()) ? date : null;

  return (
    <Link
      href={`/blog/${slug}`}
      className="group border-onyx-900 bg-parchment-100 text-onyx-900 focus-visible:outline-banana-cream-400 flex h-full flex-col border-4 shadow-[10px_14px_0_var(--color-rosy-copper-500)] transition-transform hover:-translate-y-1 focus-visible:outline-4 focus-visible:outline-offset-8"
    >
      <div className="border-onyx-900 bg-parchment-200 relative aspect-[2/1] border-b-4">
        <div className="absolute inset-0 overflow-hidden bg-black/10">
          <Image
            src={data.image}
            alt=""
            fill
            unoptimized
            sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <span className="border-onyx-900 bg-banana-cream-400 absolute -bottom-3 left-3 -rotate-6 border-2 px-3 py-1 text-xs font-extrabold tracking-widest uppercase">
          {data.category || "From the blog"}
        </span>
      </div>
      <div className="flex grow flex-col p-5 sm:p-7">
        <time
          dateTime={validDate?.toISOString()}
          className="font-oswald text-rosy-copper-600 text-xs font-bold tracking-[0.2em] uppercase"
        >
          {validDate ? dateFormatter.format(validDate) : "Date unknown"}
        </time>
        <h3 className="font-fredoka mt-3 text-2xl leading-tight font-semibold sm:text-3xl">
          {data.title}
        </h3>
        <p className="text-onyx-700 mt-3 text-base leading-relaxed font-semibold">
          {data.description}
        </p>
        <span className="border-rosy-copper-500 mt-6 inline-flex items-center gap-2 self-start border-b-2 pb-1 text-sm font-extrabold tracking-wide uppercase">
          Read the story <span aria-hidden="true">↗</span>
        </span>
      </div>
    </Link>
  );
}
