import { client } from "@/sanity/lib/client";
import { RESUME_QUERY } from "@/sanity/schemaTypes/queries";

// Saved as resume.pdf when the site is built
export const dynamic = "force-static";

export async function GET() {
  const resume = await client.fetch(RESUME_QUERY);
  const url = resume?.cvFile?.asset?.url;
  // Failing here stops the build, so the version already online stays up
  if (!url) throw new Error("No resume file found in Sanity");

  const pdf = await fetch(url);
  if (!pdf.ok) throw new Error(`Could not download the resume: ${pdf.status}`);

  return new Response(await pdf.arrayBuffer(), {
    headers: { "Content-Type": "application/pdf" },
  });
}
