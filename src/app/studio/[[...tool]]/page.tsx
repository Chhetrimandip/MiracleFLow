/**
 * This route mounts the Sanity Studio at /studio.
 * All editing happens here — visit /studio to write blog posts.
 *
 * https://github.com/sanity-io/next-sanity#studio
 */
import { NextStudio } from "next-sanity/studio";

import config from "../../../../sanity.config";

export const dynamic = "force-static";

export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  return <NextStudio config={config} />;
}
