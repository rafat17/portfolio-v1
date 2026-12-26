import { client } from "./client";

// Reads content from Sanity while the site is being built. The site is exported as
// plain files for GitHub Pages, so an edit in Sanity shows up after the next build
// (see .github/workflows/deploy.yml).
export const sanityFetch = async ({ query }: { query: string }) => ({
  data: await client.fetch(query),
});
