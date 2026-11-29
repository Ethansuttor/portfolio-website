import { serializeJsonLd } from "@/lib/seo";

/** Inline schema.org block. Server-rendered, so it's in the initial HTML. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}
