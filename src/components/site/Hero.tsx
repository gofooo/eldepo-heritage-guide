import { useRef } from "react";
import { ArrowDown, MapPin, Star } from "lucide-react";

import { images, type Copy, type SectionId } from "@/lib/site-content";
import { Magnetic, useParallax } from "./motion";

export function Hero({ t, onGo }: { t: Copy; onGo: (id: SectionId) => void }) {
  const imgRef = useRef<HTMLImageElement>(null);
  useParallax(imgRef, -0.35);

  const go = (id: SectionId) => (e: React.MouseEvent) => {
    e.preventDefault();
    onGo(id);
  };

  return (
    <section
      id="home"
      className="relative isolate flex min-h-svh items-end overflow-hidden px-5 pt-32 pb-28 sm:px-8 md:items-center md:pb-20"
    >
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <img
          ref={imgRef}
          src={images.hero.src}
          alt={t.hero.heroAlt}
          width={images.hero.width}
          height={images.hero.height}
          fetchPriority="high"
          className="size-full scale-110 object-cover object-[22%_center] will-change-transform"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-background/75 via-background/55 to-background" />
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(50rem 30rem at 15% 60%, color-mix(in oklab, var(--secondary) 75%, transparent), transparent 70%)",
        }}
      />

      <div className="mx-auto w-full max-w-6xl">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="badge-glow inline-flex items-center gap-2 rounded-full border border-primary/60 bg-primary/15 px-4 py-1.5 text-sm font-bold text-primary">
              <span className="pulse-dot h-2 w-2 rounded-full bg-open" aria-hidden="true" />
              {t.hero.open}
            </span>
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium">
              <span aria-label={t.hero.ratingLabel} className="inline-flex items-center gap-1 font-bold">
                4.2 <Star className="h-4 w-4 fill-primary text-primary" aria-hidden="true" />
              </span>
              <span aria-hidden="true" className="text-muted-foreground">•</span>
              {t.hero.reviews}
            </span>
          </div>

          <p className="caps mt-8 text-xs font-semibold text-primary sm:text-sm">{t.hero.eyebrow}</p>
          <h1 className="mt-4 text-4xl leading-[1.08] font-semibold text-balance sm:text-6xl lg:text-7xl">
            {t.hero.title} <span className="text-ember whitespace-nowrap">{t.hero.titleAccent}</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-foreground/85 sm:text-lg">
            {t.hero.lead}
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Magnetic>
              <a
                href="#menu"
                onClick={go("menu")}
                className="inline-flex items-center gap-2 rounded-full bg-ember px-7 py-3.5 font-semibold text-primary-foreground shadow-glow transition-shadow hover:shadow-[0_0_50px_-4px_var(--primary)]"
              >
                {t.hero.ctaMenu}
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#visit"
                onClick={go("visit")}
                className="glass inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold transition-colors hover:border-primary/60 hover:text-primary"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {t.hero.ctaVisit}
              </a>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}
