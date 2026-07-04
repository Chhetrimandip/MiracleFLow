import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { client } from "@/sanity/lib/client";
import { urlForImage } from "@/sanity/lib/image";
import { formatDate } from "@/sanity/lib/format";
import { postsQuery } from "@/sanity/lib/queries";

// Re-fetch published content at most once a minute (ISR).
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Playbooks on capturing leads, automating bookings, and growing local businesses without lifting a finger.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    type: "website",
    title: "The Playbook | MiracleFlow",
    description:
      "Playbooks on capturing leads, automating bookings, and growing local businesses without lifting a finger.",
    url: "/blog",
  },
};

interface PostListItem {
  _id: string;
  title: string;
  slug: string;
  summary: string;
  publishedAt: string;
  coverImage?: { asset?: unknown; alt?: string };
  author?: string;
  categories?: string[];
}

export default async function BlogIndexPage() {
  const posts = await client.fetch<PostListItem[]>(postsQuery);

  return (
    <div className="max-w-[1100px] mx-auto px-6 sm:px-14 py-20">
      {/* Header */}
      <p className="font-display text-[11px] font-semibold tracking-[0.2em] uppercase text-vermillion mb-5">
        The Playbook
      </p>
      <h1 className="font-display font-bold text-4xl sm:text-6xl text-ink tracking-tight mb-5 leading-[1.06] max-w-[680px]">
        Notes on leads, automation & growth.
      </h1>
      <p className="font-sans text-[18px] text-ink/60 max-w-[560px] mb-16 leading-relaxed">
        Practical tactics for capturing every customer — no fluff, no spa-speak.
      </p>

      {posts.length === 0 ? (
        <p className="font-sans text-ink/50">
          No posts yet. Head to{" "}
          <Link href="/studio" className="text-vermillion underline">
            /studio
          </Link>{" "}
          to write your first one.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
          {posts.map((post) => (
            <article key={post._id} className="group">
              <Link href={`/blog/${post.slug}`} className="block">
                <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-clay/20 border border-clay/15 mb-5">
                  {post.coverImage?.asset ? (
                    <Image
                      src={urlForImage(post.coverImage).width(800).height(500).fit("crop").url()}
                      alt={post.coverImage.alt || post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : null}
                </div>
                <div className="flex items-center gap-3 mb-3">
                  {post.categories?.[0] ? (
                    <span className="font-display text-[10px] font-semibold tracking-[0.16em] uppercase text-vermillion">
                      {post.categories[0]}
                    </span>
                  ) : null}
                  <span className="font-sans text-xs text-ink/40">
                    {formatDate(post.publishedAt)}
                  </span>
                </div>
                <h2 className="font-display font-bold text-2xl text-ink tracking-tight mb-2 leading-snug group-hover:text-vermillion transition-colors">
                  {post.title}
                </h2>
                <p className="font-sans text-[15px] text-ink/60 leading-relaxed line-clamp-2">
                  {post.summary}
                </p>
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
