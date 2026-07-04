import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { PortableTextBlock } from "sanity";

import { PortableText } from "@/components/blog/PortableText";
import { client } from "@/sanity/lib/client";
import { urlForImage } from "@/sanity/lib/image";
import { formatDate } from "@/sanity/lib/format";
import { postQuery, postSlugsQuery } from "@/sanity/lib/queries";
import { siteUrl } from "@/lib/site";

export const revalidate = 60;

interface Post {
  _id: string;
  title: string;
  slug: string;
  summary: string;
  publishedAt: string;
  body: PortableTextBlock[];
  coverImage?: { asset?: unknown; alt?: string };
  author?: { name: string; image?: unknown; bio?: string };
  categories?: string[];
}

// Pre-render all post pages at build time.
export async function generateStaticParams() {
  const slugs = await client.fetch<{ slug: string }[]>(postSlugsQuery);
  return slugs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await client.fetch<Post | null>(postQuery, { slug });

  if (!post) return { title: "Post not found" };

  const ogImage = post.coverImage?.asset
    ? urlForImage(post.coverImage).width(1200).height(630).fit("crop").url()
    : undefined;

  return {
    title: post.title,
    description: post.summary,
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.summary,
      url: `/blog/${slug}`,
      publishedTime: post.publishedAt,
      images: ogImage ? [{ url: ogImage, width: 1200, height: 630 }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.summary,
      images: ogImage ? [ogImage] : undefined,
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await client.fetch<Post | null>(postQuery, { slug });

  if (!post) notFound();

  const canonicalUrl = `${siteUrl}/blog/${slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    datePublished: post.publishedAt,
    mainEntityOfPage: { "@type": "WebPage", "@id": canonicalUrl },
    url: canonicalUrl,
    author: post.author?.name
      ? { "@type": "Person", name: post.author.name }
      : { "@type": "Organization", name: "MiracleFlow" },
    publisher: {
      "@type": "Organization",
      name: "MiracleFlow",
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/logo.png`,
      },
    },
    image: post.coverImage?.asset
      ? urlForImage(post.coverImage).width(1200).height(630).fit("crop").url()
      : `${siteUrl}/logo.png`,
  };

  return (
    <article className="max-w-[760px] mx-auto px-6 sm:px-8 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Link
        href="/blog"
        className="font-display text-sm text-ink/50 hover:text-vermillion transition-colors inline-flex items-center gap-1 mb-10"
      >
        &larr; All posts
      </Link>

      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        {post.categories?.[0] ? (
          <span className="font-display text-[11px] font-semibold tracking-[0.16em] uppercase text-vermillion">
            {post.categories[0]}
          </span>
        ) : null}
        <span className="font-sans text-sm text-ink/40">
          {formatDate(post.publishedAt)}
        </span>
      </div>

      <h1 className="font-display font-bold text-4xl sm:text-5xl text-ink tracking-tight leading-[1.08] mb-6">
        {post.title}
      </h1>
      <p className="font-sans text-xl text-ink/60 leading-relaxed mb-8">
        {post.summary}
      </p>

      {post.author?.name ? (
        <div className="flex items-center gap-3 pb-10 mb-10 border-b border-clay/20">
          {post.author.image ? (
            <Image
              src={urlForImage(post.author.image).width(80).height(80).fit("crop").url()}
              alt={post.author.name}
              width={40}
              height={40}
              className="rounded-full object-cover"
            />
          ) : null}
          <span className="font-display font-medium text-sm text-ink">
            {post.author.name}
          </span>
        </div>
      ) : null}

      {/* Cover */}
      {post.coverImage?.asset ? (
        <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-clay/15 mb-12">
          <Image
            src={urlForImage(post.coverImage).width(1400).fit("max").url()}
            alt={post.coverImage.alt || post.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 760px"
            className="object-cover"
          />
        </div>
      ) : null}

      {/* Body */}
      <div className="max-w-none">
        <PortableText value={post.body} />
      </div>

      {/* CTA */}
      <div className="mt-16 pt-10 border-t border-clay/20">
        <Link
          href="/#section-cta"
          className="inline-flex items-center gap-2 bg-vermillion text-white font-display font-semibold text-sm py-4 px-8 rounded-full shadow-sm hover:opacity-90 transition-all duration-200"
        >
          Book a free call &rarr;
        </Link>
      </div>
    </article>
  );
}
