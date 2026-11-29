import { llmsFullTxt } from "@/lib/llms";

// Rendered once at build time from lib/ data, then served as a static file.
export const dynamic = "force-static";

export function GET() {
  return new Response(llmsFullTxt(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
