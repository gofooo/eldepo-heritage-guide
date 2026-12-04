import { Link } from "@tanstack/react-router";
import { Flame, Home, Images, MapPin, Phone, UtensilsCrossed, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  PHONE_HREF,
  SECTION_IDS,
  type Copy,
  type Lang,
  type SectionId,
} from "@/lib/site-content";
import { KhinkaliMark } from "./motifs";

const ICONS: Record<SectionId, LucideIcon> = {
  home: Home,
  story: Flame,
  menu: UtensilsCrossed,
  gallery: Images,
  visit: MapPin,
};

type Props = {
  lang: Lang;
  t: Copy;
  active: SectionId;
  onGo: (id: SectionId) => void;
};

export function SiteHeader({ lang, t, active, onGo }: Props) {
  const go = (id: SectionId) => (e: React.MouseEvent) => {
    e.preventDefault();
    onGo(id);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3">
        <div className="glass mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full py-2 pr-2 pl-4 shadow-deep">
          <a href="#home" onClick={go("home")} className="flex min-w-0 items-center gap-2">
            <KhinkaliMark className="h-7 w-7 shrink-0 text-primary" />
            <span className="truncate font-display text-lg font-semibold tracking-wide">
              {t.brand}
            </span>
          </a>

          <nav aria-label={t.navLabel} className="hidden md:block">
            <ul className="flex items-center gap-1">
              {SECTION_IDS.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={go(id)}
                    aria-current={active === id ? "true" : undefined}
                    className={cn(
                      "rounded-full px-3 py-2 text-sm font-medium transition-colors lg:px-4",
                      active === id
                        ? "bg-primary/15 text-primary"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {t.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <div
              role="group"
              aria-label={t.langSwitch}
              className="flex rounded-full border border-border p-0.5 text-xs font-semibold"
            >
              <Link
                to="/"
                lang="ka"
                aria-label="ქართული"
                aria-current={lang === "ka" ? "true" : undefined}
                className={cn(
                  "rounded-full px-2.5 py-1.5 transition-colors",
                  lang === "ka" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                ქარ
              </Link>
              <Link
                to="/en"
                lang="en"
                aria-label="English"
                aria-current={lang === "en" ? "true" : undefined}
                className={cn(
                  "rounded-full px-2.5 py-1.5 transition-colors",
                  lang === "en" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                EN
              </Link>
            </div>
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-2 rounded-full bg-ember px-3 py-2 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105 sm:px-4"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">{t.call}</span>
              <span className="sr-only sm:hidden">{t.call}</span>
            </a>
          </div>
        </div>
      </header>

      {/* phone and small tablet: bar at the bottom of the screen */}
      <nav
        aria-label={t.navLabel}
        className="fixed inset-x-0 bottom-0 z-40 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:hidden"
      >
        <ul className="glass mx-auto grid max-w-md grid-cols-5 rounded-2xl p-1 shadow-deep">
          {SECTION_IDS.map((id) => {
            const Icon = ICONS[id];
            const on = active === id;
            return (
              <li key={id} className="min-w-0">
                <a
                  href={`#${id}`}
                  onClick={go(id)}
                  aria-current={on ? "true" : undefined}
                  className={cn(
                    "flex flex-col items-center gap-1 rounded-xl px-1 py-2 text-[0.65rem] font-medium transition-colors",
                    on ? "bg-primary/15 text-primary" : "text-muted-foreground",
                  )}
                >
                  <Icon className={cn("h-5 w-5 transition-transform", on && "-translate-y-0.5 scale-110")} aria-hidden="true" />
                  <span className="w-full truncate text-center">{t.nav[id]}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
