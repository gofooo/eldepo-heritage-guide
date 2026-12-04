import { useCallback, useEffect, useRef, useState } from "react";

import {
  PHONE_DISPLAY,
  PHONE_HREF,
  SECTION_IDS,
  copy,
  type Lang,
  type SectionId,
} from "@/lib/site-content";
import { Gallery } from "./Gallery";
import { Hero } from "./Hero";
import { MenuShowcase } from "./MenuShowcase";
import { Borjgali, KhinkaliMark } from "./motifs";
import { SiteHeader } from "./SiteHeader";
import { Story } from "./Story";
import { Visit } from "./Visit";

const WIPE_MS = 720;

export function Site({ lang, menu }: { lang: Lang; menu: string | undefined }) {
  const t = copy[lang];
  const [active, setActive] = useState<SectionId>("home");
  const [wipe, setWipe] = useState<{ key: number; target: SectionId } | null>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const id = SECTION_IDS.find((s) => s === e.target.id);
          if (e.isIntersecting && id) setActive(id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, []);

  useEffect(() => () => timers.current.forEach((id) => window.clearTimeout(id)), []);

  /** Jump to a section behind a rising "steam" curtain with a spinning Borjgali. */
  const go = useCallback((id: SectionId) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.scrollIntoView();
      return;
    }
    timers.current.forEach((x) => window.clearTimeout(x));
    setWipe((w) => ({ key: (w?.key ?? 0) + 1, target: id }));
    timers.current = [
      window.setTimeout(() => el.scrollIntoView({ behavior: "instant" }), WIPE_MS * 0.45),
      window.setTimeout(() => setWipe(null), WIPE_MS + 40),
    ];
  }, []);

  return (
    <div className="relative">
      <SiteHeader lang={lang} t={t} active={active} onGo={go} />
      <main>
        <Hero t={t} onGo={go} />
        <Story t={t} />
        <MenuShowcase lang={lang} t={t} category={menu} />
        <Gallery lang={lang} t={t} />
        <Visit t={t} />
      </main>

      <footer className="border-t border-border bg-background/80 px-5 pt-12 pb-28 sm:px-8 md:pb-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 text-center md:flex-row md:justify-between md:text-left">
          <div className="flex items-center gap-3">
            <KhinkaliMark className="h-9 w-9 text-primary" />
            <div>
              <p className="font-display text-xl font-semibold">{t.brand}</p>
              <p className="text-sm text-muted-foreground">{t.footer}</p>
            </div>
          </div>
          <div className="text-sm text-muted-foreground">
            <p>{t.visit.address}</p>
            <a href={PHONE_HREF} className="text-primary hover:underline">
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </footer>

      {wipe && (
        <div
          key={wipe.key}
          aria-hidden="true"
          className="steam-wipe pointer-events-none fixed inset-0 z-[60] flex flex-col items-center justify-center gap-5 bg-linear-to-b from-secondary via-background to-secondary"
        >
          <Borjgali className="borjgali-spin h-24 w-24 text-primary" />
          <p className="font-display text-2xl font-semibold tracking-wide">{t.nav[wipe.target]}</p>
        </div>
      )}
    </div>
  );
}
