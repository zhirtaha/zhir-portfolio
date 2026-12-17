"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useState } from "react";
import type { IconType } from "react-icons";
import { SiDart, SiFirebase, SiFlutter, SiGit, SiReact, SiSwift, SiTailwindcss } from "react-icons/si";
import { orbitInner, orbitOuter, stack, type StackItem, type StackLogo } from "@/lib/data";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";

const logos: Record<StackLogo, IconType> = {
  flutter: SiFlutter,
  dart: SiDart,
  swift: SiSwift,
  firebase: SiFirebase,
  react: SiReact,
  tailwind: SiTailwindcss,
  git: SiGit,
};

// Logos have different shapes (a square badge, a wide wave, a diamond), so each is nudged to look the same size.
const opticalScale: Partial<Record<StackLogo, number>> = {
  swift: 0.86,
  tailwind: 1.12,
  git: 0.94,
  react: 0.96,
};

/** The tool's brand logo, or its two-letter mark when no logo is available. */
function BrandMark({ item }: { item: StackItem }) {
  if (!item.logo) {
    return <span className="font-display text-[34px] leading-none font-extrabold tracking-[-0.03em]">{item.symbol}</span>;
  }
  const Logo = logos[item.logo];
  return (
    <span className="flex size-[clamp(52px,42cqw,84px)] items-center justify-center transition-transform duration-300 group-hover:scale-110">
      <Logo
        className="size-full drop-shadow-[0_4px_10px_rgba(0,0,0,0.18)]"
        style={{ transform: `scale(${opticalScale[item.logo] ?? 1})` }}
      />
    </span>
  );
}

type Chip = { name: string; color: string; x: number; y: number };

function OrbitRing({ chips, spin, counter }: { chips: Chip[]; spin: string; counter: string }) {
  return (
    <div className={`absolute inset-0 ${spin} group-hover:[animation-play-state:paused] motion-reduce:animate-none`}>
      {chips.map((c) => (
        <span key={c.name} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: c.x, top: c.y }}>
          <span
            className={`inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2.25 text-sm font-semibold whitespace-nowrap shadow-[0_10px_24px_-14px_rgba(0,0,0,0.35)] ${counter} group-hover:[animation-play-state:paused] motion-reduce:animate-none`}
          >
            <span className="size-2.5 rounded-full" style={{ background: c.color }} />
            {c.name}
          </span>
        </span>
      ))}
    </div>
  );
}

function Orbit() {
  return (
    <Reveal className="shrink-0 max-[520px]:-m-15 max-[520px]:scale-[0.72]">
      <div aria-hidden="true" className="group relative size-110">
        <div className="absolute top-5 left-5 size-100 rounded-full border border-dashed border-line" />
        <div className="absolute top-25 left-25 size-60 rounded-full border border-dashed border-line" />
        <div className="absolute top-40 left-40 size-30 animate-glow rounded-full bg-accent-2 motion-reduce:animate-none" />
        <span className="absolute top-40 left-40 block size-30 overflow-hidden rounded-full bg-accent-2 shadow-[0_20px_40px_-18px_rgba(0,0,0,0.45)]">
          <Image src="/images/zhira-head.png" alt="" width={240} height={240} className="size-full" />
        </span>
        <OrbitRing chips={orbitInner} spin="animate-orbit" counter="animate-orbit-reverse" />
        <OrbitRing chips={orbitOuter} spin="animate-orbit-slow" counter="animate-orbit-slow-reverse" />
      </div>
    </Reveal>
  );
}

function Tile({ item, index, flipped, onTap }: { item: StackItem; index: number; flipped: boolean; onTap: () => void }) {
  const face =
    "absolute flex flex-col rounded-[22px] backface-hidden [-webkit-backface-visibility:hidden]";

  return (
    <motion.button
      type="button"
      onClick={onTap}
      aria-pressed={flipped}
      aria-label={`${item.name}: ${item.description}`}
      initial={{ opacity: 0, y: 40, rotateX: -25, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1], delay: index * 0.06 }}
      className="group @container block w-[calc((100%-14px)/2)] @md:w-[calc((100%-28px)/3)] @xl:w-[calc((100%-42px)/4)] aspect-[1/1.08] cursor-pointer max-sm:aspect-[1/1.2] rounded-[22px] text-left perspective-[900px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      {/* Flips on hover (mouse) or on tap (touch screens), one card at a time */}
      <span
        className={`relative block size-full transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] transform-3d [@media(hover:hover)]:group-hover:transform-[rotateY(180deg)] group-focus-visible:transform-[rotateY(180deg)] ${
          flipped ? "[@media(hover:none)]:transform-[rotateY(180deg)]" : ""
        }`}
      >
        {/* Front: brand colour */}
        <span
          className={`${face} inset-0 p-4 shadow-[0_14px_30px_-18px_rgba(0,0,0,0.45)]`}
          style={{ background: item.color, color: item.onColor }}
        >
          <span className="flex items-center justify-center gap-1.5 text-[11px] font-bold tracking-[0.06em] whitespace-nowrap opacity-80">
            <span>{String(index + 1).padStart(2, "0")}</span>
            <span aria-hidden="true" className="opacity-60">·</span>
            <span className="uppercase">{item.category}</span>
          </span>
          {/* Same three rows in every card, so logos and names line up across the grid */}
          <span aria-hidden="true" className="flex flex-1 items-center justify-center pt-1">
            <BrandMark item={item} />
          </span>
          {/* Name size follows the card's width, so even "Tailwind CSS" stays on one line */}
          <span className="block text-center font-display text-[clamp(13px,11cqw,18px)] leading-tight font-bold tracking-[-0.01em] whitespace-nowrap">
            {item.name}
          </span>
        </span>

        {/* Back: logo badge, name and description, centred as one group */}
        <span
          className={`${face} inset-px items-center justify-center gap-2 border-2 bg-surface p-3.5 text-center text-ink transform-[rotateY(180deg)]`}
          style={{ borderColor: item.color }}
        >
          <span
            aria-hidden="true"
            className="flex size-[clamp(28px,22cqw,38px)] shrink-0 items-center justify-center rounded-xl"
            style={{ background: `color-mix(in srgb, ${item.color} 18%, transparent)`, color: item.color }}
          >
            {item.logo ? (
              (() => {
                const Logo = logos[item.logo];
                return <Logo className="size-[55%]" />;
              })()
            ) : (
              <span className="size-2.5 rounded-full" style={{ background: item.color }} />
            )}
          </span>
          <span className="font-display text-[clamp(12px,9.5cqw,16px)] leading-tight font-bold whitespace-nowrap">{item.name}</span>
          <span className="block text-[clamp(10.5px,8.2cqw,13px)] leading-[1.4] text-muted">{item.description}</span>
        </span>
      </span>
    </motion.button>
  );
}

export function Stack() {
  const [flipped, setFlipped] = useState<number | null>(null);

  return (
    <section id="stack" className="mx-auto max-w-290 px-5 pt-18 sm:px-8 sm:pt-28">
      <SectionHeader
        eyebrow="02 — Stack"
        title="The tools in my orbit."
        description="Flutter at the core, everything else spinning around it. Hover or tap a card to flip it."
      />
      <div className="flex flex-wrap items-center justify-center gap-12">
        <Orbit />
        {/* Wrapping row of cards: an unfinished last row sits in the middle */}
        <div className="@container min-w-0 flex-[1_1_420px]">
        <div className="flex flex-wrap justify-center gap-3.5">
          {stack.map((item, i) => (
            <Tile
              key={item.name}
              item={item}
              index={i}
              flipped={flipped === i}
              onTap={() => setFlipped((cur) => (cur === i ? null : i))}
            />
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}
