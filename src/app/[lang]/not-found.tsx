import { lang as rootLang } from "next/root-params";
import { defaultLocale, hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import NotFoundView from "@/components/views/NotFoundView";

export default async function NotFound() {
  const value = await rootLang();
  const lang = hasLocale(value) ? value : defaultLocale;
  return <NotFoundView lang={lang} t={getDictionary(lang).notFound} />;
}
