import { useRef } from "react";
import { Armchair, Heart, Moon, Users, Wallet, Wine, type LucideIcon } from "lucide-react";

import { images, type Copy } from "@/lib/site-content";
import { Borjgali } from "./motifs";
import { Reveal, Tilt, useParallax } from "./motion";

const ICONS: LucideIcon[] = [Heart, Wallet, Users, Armchair, Wine, Moon];

export function Story({ t }: { t: Copy }) {
  const foodRef = useRef<HTMLImageElement>(null);
  const roomRef = useRef<HTMLDivElement>(null);
  useParallax(foodRef, -0.08);
  useParallax(roomRef, 0.07);

  return (
    <section id="story" className="relative overflow-hidden px-5 py-24 sm:px-8 lg:py-32">
      <Borjgali className="borjgali-slow pointer-events-none absolute -top-24 -right-24 h-96 w-96 text-primary/5" />
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <Reveal>
            <p className="caps text-xs font-semibold text-primary sm:text-sm">{t.story.eyebrow}</p>
            <h2 className="mt-4 text-3xl leading-tight font-semibold text-balance sm:text-5xl">
              {t.story.title}
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t.story.lead}
            </p>
          </Reveal>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {t.story.features.map((f, i) => {
              const Icon = ICONS[i] ?? Heart;
              return (
                <li key={f.title}>
                  <Reveal delay={i * 70} className="h-full">
                    <Tilt className="glass h-full rounded-2xl p-5">
                      <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
                      <h3 className="mt-3 text-lg leading-snug font-semibold">{f.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
                    </Tilt>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>

        <Reveal delay={120}>
          <div className="relative mx-auto max-w-md pb-16 lg:max-w-none">
            <div className="aspect-[4/5] overflow-hidden rounded-3xl border border-border shadow-deep">
              <img
                ref={foodRef}
                src={images.khinkali.src}
                alt={t.story.photoKhinkali}
                width={images.khinkali.width}
                height={images.khinkali.height}
                loading="lazy"
                className="size-full scale-125 object-cover will-change-transform"
              />
            </div>
            <div className="absolute right-0 bottom-0 w-[46%] sm:-right-4">
              <div
                ref={roomRef}
                className="aspect-[3/4] overflow-hidden rounded-2xl border-4 border-background shadow-deep will-change-transform"
              >
                <img
                  src={images.inside.src}
                  alt={t.story.photoInside}
                  width={images.inside.width}
                  height={images.inside.height}
                  loading="lazy"
                  className="size-full object-cover"
                />
              </div>
            </div>
            <div className="absolute -left-2 bottom-6 rounded-2xl bg-secondary px-5 py-4 shadow-deep sm:-left-6">
              <p className="font-display text-3xl font-semibold text-primary">10–20 ₾</p>
              <p className="text-xs text-secondary-foreground/80">{t.story.stats[3]?.label}</p>
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal className="mx-auto mt-20 max-w-6xl">
        <dl className="glass grid grid-cols-2 gap-y-8 rounded-3xl px-6 py-8 text-center lg:grid-cols-4">
          {t.story.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse gap-1 px-2">
              <dt className="text-xs text-muted-foreground sm:text-sm">{s.label}</dt>
              <dd className="font-display text-3xl font-semibold text-ember sm:text-4xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
