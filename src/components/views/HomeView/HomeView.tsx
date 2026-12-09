import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Learning from "@/components/sections/Learning";
import Journey from "@/components/sections/Journey";
import Stack from "@/components/sections/Stack";
import Work from "@/components/sections/Work";
import Contact from "@/components/sections/Contact";
import Marquee from "@/components/ui/Marquee";
import RevealObserver from "@/components/ui/RevealObserver";

type Props = { lang: Locale; t: Dictionary; formEnabled?: boolean; now?: Date };

// Keep the section order in sync with `src/config/sections.ts` (enforced by HomeView.test.tsx).
export default function HomeView({ lang, t, formEnabled = false, now = new Date() }: Props) {
  return (
    <>
      <Nav lang={lang} t={t.nav} role={t.profile.role} palette={t.palette} />
      <main id="main">
        <Hero lang={lang} t={t} now={now} />
        <Marquee label={t.stack.label} />
        <About t={t} now={now} />
        <Learning lang={lang} t={t} />
        <Journey lang={lang} t={t} now={now} />
        <Stack t={t} />
        <Work lang={lang} t={t} />
        <Contact lang={lang} t={t} formEnabled={formEnabled} />
      </main>
      <Footer t={t.footer} now={now} />
      <RevealObserver />
    </>
  );
}
