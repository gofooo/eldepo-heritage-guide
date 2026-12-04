import { KhinkaliMark } from "./motifs";

/** Full-screen intro. Pure CSS: it fades itself out after ~1.8s, even without scripts. */
export function Preloader() {
  return (
    <div
      aria-hidden="true"
      className="preloader pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center gap-8 bg-background"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(40rem 30rem at 50% 45%, color-mix(in oklab, var(--secondary) 80%, transparent), transparent 70%)",
        }}
      />
      <KhinkaliMark animated className="relative h-40 w-40 text-primary sm:h-48 sm:w-48" />
      <div className="relative flex flex-col items-center gap-4 px-6">
        <p className="preloader-word text-center font-display text-xl font-semibold tracking-[0.3em] text-foreground sm:text-3xl">
          EL DEPO • KUTAISI • 24/7
        </p>
        <div className="h-1 w-56 overflow-hidden rounded-full bg-foreground/10 sm:w-80">
          <div className="wine-fill h-full rounded-full bg-linear-to-r from-wine via-accent to-primary" />
        </div>
      </div>
    </div>
  );
}
