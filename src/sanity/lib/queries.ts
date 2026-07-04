import { groq } from "next-sanity";

// All posts, newest first — for the /blog list page.
export const postsQuery = groq`
  *[_type == "post" && defined(slug.current)] | order(publishedAt desc) {
    _id,
    title,
    "slug": slug.current,
    summary,
    publishedAt,
    coverImage,
    "author": author->name,
    "categories": categories[]->title
  }
`;

// Single post by slug — for /blog/[slug].
export const postQuery = groq`
  *[_type == "post" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    summary,
    publishedAt,
    coverImage,
    body,
    "author": author->{name, image, bio},
    "categories": categories[]->title
  }
`;

// Just the slugs — for generateStaticParams.
export const postSlugsQuery = groq`
  *[_type == "post" && defined(slug.current)]{ "slug": slug.current }
`;

// Slugs + last-modified timestamps — for the XML sitemap.
export const postsSitemapQuery = groq`
  *[_type == "post" && defined(slug.current)] | order(publishedAt desc) {
    "slug": slug.current,
    publishedAt,
    _updatedAt
  }
`;
