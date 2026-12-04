import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";

import { cn } from "@/lib/utils";
import {
  DEFAULT_CATEGORY,
  homePath,
  menuCategories,
  type Copy,
  type Lang,
} from "@/lib/site-content";
import { KhinkaliMark } from "./motifs";
import { Reveal, Tilt } from "./motion";

export function formatPrice(price: number) {
  return Number.isInteger(price) ? String(price) : price.toFixed(2);
}

type Props = { lang: Lang; t: Copy; category: string | undefined };

export function MenuShowcase({ lang, t, category }: Props) {
  const active = menuCategories.find((c) => c.id === category) ?? DEFAULT_CATEGORY;
  const other: Lang = lang === "ka" ? "en" : "ka";

  const tabRefs = useRef(new Map<string, HTMLDivElement>());
  const [pill, setPill] = useState({ left: 0, width: 0 });

  useLayoutEffect(() => {
    const measure = () => {
      const el = tabRefs.current.get(active.id);
      if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth });
    };
    measure();
    tabRefs.current.get(active.id)?.scrollIntoView({ block: "nearest", inline: "center" });
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active.id, lang]);

  return (
    <section id="menu" className="relative px-5 py-24 sm:px-8 lg:py-32">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-b from-transparent via-secondary/45 to-transparent"
      />
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="caps text-xs font-semibold text-primary sm:text-sm">{t.menu.eyebrow}</p>
          <h2 className="mt-4 text-3xl font-semibold text-balance sm:text-5xl">{t.menu.title}</h2>
          <p className="mt-5 text-muted-foreground sm:text-lg">{t.menu.lead}</p>
        </Reveal>

        <Reveal delay={100} className="mt-10">
          <div className="no-scrollbar -mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
            <div
              role="tablist"
              aria-label={t.menu.tabsLabel}
              className="glass relative mx-auto flex w-max gap-1 rounded-full p-1.5"
            >
              <span
                aria-hidden="true"
                className="absolute top-1.5 bottom-1.5 rounded-full bg-ember shadow-glow transition-[left,width] duration-500 ease-[cubic-bezier(0.3,1.3,0.5,1)]"
                style={{ left: pill.left, width: pill.width }}
              />
              {menuCategories.map((c) => {
                const on = c.id === active.id;
                return (
                  <div
                    key={c.id}
                    ref={(el) => {
                      if (el) tabRefs.current.set(c.id, el);
                      else tabRefs.current.delete(c.id);
                    }}
                    className="relative"
                  >
                    <Link
                      to={homePath[lang]}
                      search={{ menu: c.id }}
                      replace
                      resetScroll={false}
                      role="tab"
                      aria-selected={on}
                      aria-controls="menu-panel"
                      className={cn(
                        "block rounded-full px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors duration-300 sm:px-5",
                        on ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {c.label[lang]}
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div id="menu-panel" role="tabpanel" aria-label={active.label[lang]} className="mt-10">
          <div key={`${active.id}-bar`} className="mb-6 flex items-center gap-3 text-primary">
            <KhinkaliMark className="borjgali-spin h-6 w-6 shrink-0" />
            <span className="steam-sweep h-px flex-1 bg-linear-to-r from-primary to-transparent" />
          </div>
          <ul key={active.id} className="menu-panel-in grid gap-4 md:grid-cols-2">
            {active.items.map((item, i) => (
              <li key={item.en} style={{ "--i": i } as React.CSSProperties}>
                <Tilt className="glass h-full rounded-2xl p-5 sm:p-6">
                  <div className="relative grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
                    <div className="min-w-0">
                      <h3 lang={lang} className="text-xl leading-snug font-semibold">
                        {item[lang]}
                      </h3>
                      <p lang={other} className="mt-0.5 text-sm text-primary/90">
                        {item[other]}
                      </p>
                    </div>
                    <p className="shrink-0 text-right">
                      <span className="font-display text-2xl font-semibold text-primary">
                        {formatPrice(item.price)}
                      </span>{" "}
                      <span className="text-sm text-muted-foreground">{t.menu.currency}</span>
                      {item.unit && (
                        <span className="block text-xs text-muted-foreground">
                          / {item.unit[lang]}
                        </span>
                      )}
                    </p>
                  </div>
                  <p className="relative mt-3 text-sm leading-relaxed text-muted-foreground">
                    {item.desc[lang]}
                  </p>
                </Tilt>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center text-xs text-muted-foreground">{t.menu.priceNote}</p>
        </div>
      </div>
    </section>
  );
}
