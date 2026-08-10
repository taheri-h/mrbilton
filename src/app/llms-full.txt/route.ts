import { buildLlmsTxt } from "@/lib/llms-content";

export async function GET() {
  return new Response(buildLlmsTxt(true), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
