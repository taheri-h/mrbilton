import { buildLlmsTxt } from "@/lib/llms-content";

const headers = {
  "Content-Type": "text/plain; charset=utf-8",
  "Cache-Control": "public, max-age=86400",
};

export async function GET() {
  return new Response(buildLlmsTxt(false), { headers });
}
