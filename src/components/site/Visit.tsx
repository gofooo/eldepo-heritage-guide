import { ArrowUpRight, Car, Clock, CreditCard, MapPin, Phone } from "lucide-react";

import {
  MAPS_EMBED_URL,
  MAPS_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
  type Copy,
} from "@/lib/site-content";
import { Magnetic, Reveal } from "./motion";

export function Visit({ t }: { t: Copy }) {
  const v = t.visit;
  return (
    <section id="visit" className="relative px-5 py-24 sm:px-8 lg:py-32">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-b from-transparent via-card to-secondary/60"
      />
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <p className="caps text-xs font-semibold text-primary sm:text-sm">{v.eyebrow}</p>
          <h2 className="mt-4 text-3xl font-semibold text-balance sm:text-5xl">{v.title}</h2>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal className="space-y-6">
            <div className="glass rounded-3xl p-6 sm:p-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-open/15 px-3 py-1 text-sm font-semibold text-open">
                <span className="pulse-dot h-2 w-2 rounded-full bg-open" aria-hidden="true" />
                {v.openNow}
              </span>
              <dl className="mt-6 space-y-5">
                <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                  <Clock className="mt-1 h-5 w-5 text-primary" aria-hidden="true" />
                  <div>
                    <dt className="text-sm text-muted-foreground">{v.hoursLabel}</dt>
                    <dd className="font-display text-xl font-semibold">{v.hours}</dd>
                  </div>
                </div>
                <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                  <MapPin className="mt-1 h-5 w-5 text-primary" aria-hidden="true" />
                  <div>
                    <dt className="text-sm text-muted-foreground">{v.addressLabel}</dt>
                    <dd className="font-display text-xl font-semibold">{v.address}</dd>
                  </div>
                </div>
                <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                  <Phone className="mt-1 h-5 w-5 text-primary" aria-hidden="true" />
                  <div>
                    <dt className="text-sm text-muted-foreground">{v.phoneLabel}</dt>
                    <dd>
                      <a
                        href={PHONE_HREF}
                        className="font-display text-xl font-semibold underline decoration-primary/50 underline-offset-4 transition-colors hover:text-primary"
                      >
                        {PHONE_DISPLAY}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
              <Magnetic className="mt-8">
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-ember px-6 py-3.5 font-semibold text-primary-foreground shadow-glow"
                >
                  {v.mapsButton}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Magnetic>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="glass rounded-3xl p-6">
                <CreditCard className="h-6 w-6 text-primary" aria-hidden="true" />
                <h3 className="mt-3 text-lg font-semibold">{v.payTitle}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.pay}</p>
              </div>
              <div className="glass rounded-3xl p-6">
                <Car className="h-6 w-6 text-primary" aria-hidden="true" />
                <h3 className="mt-3 text-lg font-semibold">{v.parkTitle}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.park}</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="space-y-6">
            <div className="glass rounded-3xl p-6 sm:p-8">
              <h3 className="text-xl font-semibold">{v.busyTitle}</h3>
              <ul className="mt-6 space-y-5">
                {v.busy.map((b) => (
                  <li key={b.time}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <p className="font-semibold">
                        {b.label}{" "}
                        <span className="text-sm font-normal text-muted-foreground">{b.time}</span>
                      </p>
                      <p className="text-sm text-muted-foreground">{b.note}</p>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-foreground/10">
                      <div className="h-full rounded-full bg-ember" style={{ width: `${b.level}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="aspect-[4/3] overflow-hidden rounded-3xl border border-border shadow-deep sm:aspect-video lg:aspect-[4/3]">
              <iframe
                src={MAPS_EMBED_URL}
                title={v.mapTitle}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="map-dark size-full border-0"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
