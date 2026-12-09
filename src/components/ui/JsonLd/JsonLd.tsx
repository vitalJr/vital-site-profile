import { serializeJsonLd } from "@/lib/jsonLd";

/** Structured data for search engines. A plain <script> (not next/script): it is data, not code. */
export default function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}
