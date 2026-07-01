import { createClient } from "next-sanity";

import { apiVersion, dataset, projectId } from "../env";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  // Set to false in your Studio to see fresh data while editing.
  // Published pages use ISR (see revalidate in the page files).
  useCdn: true,
});
