import { notFound } from "next/navigation";

// Any unknown URL inside a locale (e.g. /pt/nope) renders the localised app/[lang]/not-found.tsx.
export default function CatchAll() {
  notFound();
}
