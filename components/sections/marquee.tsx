import { marquee } from "@/lib/data";

/** Endless strip of the tech stack. Pauses on hover. */
export function Marquee() {
  // The list is rendered twice so the -50% loop is seamless.
  const items = [...marquee, ...marquee];

  return (
    <section aria-label="Tech stack" className="group overflow-hidden border-y border-line bg-surface py-5.5">
      <div className="flex w-max animate-marquee items-center gap-4 font-display text-[22px] font-semibold tracking-[-0.01em] group-hover:[animation-play-state:paused] motion-reduce:animate-none sm:text-[28px]">
        {items.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-4" aria-hidden={i >= marquee.length}>
            <span>{item}</span>
            <span className="text-accent">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}
