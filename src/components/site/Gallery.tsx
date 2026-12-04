import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, ImagePlus, X, ZoomIn } from "lucide-react";

import { cn } from "@/lib/utils";
import { galleryItems, type Copy, type Lang } from "@/lib/site-content";
import { Reveal } from "./motion";

const photos = galleryItems.flatMap((g) => (g.kind === "photo" ? [g] : []));

export function Gallery({ lang, t }: { lang: Lang; t: Copy }) {
  const [index, setIndex] = useState<number | null>(null);
  const current = index === null ? undefined : photos[index];

  const step = (dir: 1 | -1) =>
    setIndex((i) => (i === null ? i : (i + dir + photos.length) % photos.length));

  return (
    <section id="gallery" className="px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <p className="caps text-xs font-semibold text-primary sm:text-sm">{t.gallery.eyebrow}</p>
          <h2 className="mt-4 text-3xl font-semibold text-balance sm:text-5xl">{t.gallery.title}</h2>
          <p className="mt-5 text-muted-foreground sm:text-lg">{t.gallery.lead}</p>
        </Reveal>

        <ul className="mt-12 columns-2 gap-3 sm:gap-4 lg:columns-3">
          {galleryItems.map((g, i) => (
            <li key={i} className="mb-3 break-inside-avoid sm:mb-4">
              <Reveal delay={(i % 3) * 80}>
                {g.kind === "photo" ? (
                  <button
                    type="button"
                    onClick={() => setIndex(photos.indexOf(g))}
                    aria-label={`${t.gallery.open}: ${g.alt[lang]}`}
                    className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-border shadow-deep"
                  >
                    <img
                      src={g.src}
                      alt={g.alt[lang]}
                      width={g.width}
                      height={g.height}
                      loading="lazy"
                      className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <span className="absolute inset-0 flex items-end justify-between gap-2 bg-linear-to-t from-background/90 via-transparent to-transparent p-3 text-left text-sm font-medium opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                      <span className="min-w-0">{g.alt[lang]}</span>
                      <ZoomIn className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                    </span>
                  </button>
                ) : (
                  <div
                    className={cn(
                      "flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-primary bg-secondary/60 p-4 text-center",
                      g.tall ? "aspect-[3/4]" : "aspect-[4/3]",
                    )}
                  >
                    <ImagePlus className="h-7 w-7 text-primary" aria-hidden="true" />
                    <p className="caps text-[0.65rem] font-semibold text-primary">{t.gallery.placeholder}</p>
                    <p className="font-display text-lg font-semibold sm:text-xl">{g.label[lang]}</p>
                  </div>
                )}
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <Dialog.Root open={current !== undefined} onOpenChange={(o) => !o && setIndex(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-background/92 backdrop-blur-md data-[state=open]:animate-in data-[state=open]:fade-in-0" />
          <Dialog.Content
            aria-describedby={undefined}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") step(1);
              if (e.key === "ArrowLeft") step(-1);
            }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 p-4 outline-hidden data-[state=open]:animate-in data-[state=open]:zoom-in-95 data-[state=open]:fade-in-0 sm:p-10"
          >
            {current && (
              <>
                <img
                  key={current.src}
                  src={current.src}
                  alt={current.alt[lang]}
                  width={current.width}
                  height={current.height}
                  className="max-h-[72svh] w-auto max-w-full animate-in rounded-2xl border border-border object-contain shadow-deep fade-in-0 zoom-in-95"
                />
                <Dialog.Title className="text-center font-display text-lg font-medium">
                  {current.alt[lang]}
                </Dialog.Title>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label={t.gallery.prev}
                    className="glass rounded-full p-3 transition-colors hover:text-primary"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <span className="min-w-12 text-center text-sm text-muted-foreground">
                    {(index ?? 0) + 1} / {photos.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label={t.gallery.next}
                    className="glass rounded-full p-3 transition-colors hover:text-primary"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              </>
            )}
            <Dialog.Close
              aria-label={t.gallery.close}
              className="glass absolute top-4 right-4 rounded-full p-3 transition-colors hover:text-primary"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
