import { ventures } from "@/lib/site";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const dynamicParams = false;
export function generateStaticParams() { return ventures.map(({slug}) => ({slug})); }
export async function GET(_request: Request, {params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params;
  const project = ventures.find(entry => entry.slug === slug);
  if (!project) return new Response("Project not found", {status:404});
  const png = await readFile(join(process.cwd(), "public", "previews", project.slug + ".png"));
  return new Response(new Uint8Array(png), {headers: {"Content-Type": "image/png"}});
}
