"use client";

import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { experience } from "@/lib/data";
import { PingDot } from "@/components/ui/ping-dot";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-290 px-5 pt-18 pb-16 sm:px-8 sm:pt-28 sm:pb-24">
      <SectionHeader
        eyebrow="04 — Experience"
        title="Where I've been building"
        description="Real products, real users — from the first idea to the app store."
      />

      <Reveal className="flex flex-wrap gap-7 rounded-3xl border border-line bg-surface px-5.5 py-7 sm:gap-12 sm:rounded-4xl sm:p-10">
        {/* Company */}
        <div className="min-w-0 flex-[1_1_280px]">
          <div className="mb-5 flex flex-wrap items-center gap-2.5">
            <span className="text-[13px] text-muted">{experience.period}</span>
            <span className="inline-flex items-center gap-2 rounded-full bg-accent-2 px-3 py-1.25 text-[11px] font-semibold text-[#111114]">
              <PingDot color="#111114" size={7} />
              NOW
            </span>
          </div>
          <h3 className="mb-2.5 font-display text-[44px] leading-none font-bold tracking-[-0.03em]">
            {experience.company}
          </h3>
          <p className="mb-6 text-[17px] leading-6.5 font-medium">{experience.role}</p>
          <ul className="flex flex-wrap gap-2">
            {experience.tags.map((tag) => (
              <li key={tag} className="rounded-full border border-line bg-bg px-3 py-1.75 text-xs">
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <Timeline />
      </Reveal>
    </section>
  );
}

// The line fills as you scroll; each dot lights up and pulses when the fill reaches it.
function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const dots = useRef<(HTMLSpanElement | null)[]>([]);
  const stops = useRef<number[]>([]);
  const [reached, setReached] = useState(-1);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.4 });

  // Where each dot sits along the line, as a 0–1 share of its length.
  useEffect(() => {
    const measure = () => {
      const box = ref.current;
      if (!box) return;
      const length = box.offsetHeight - 28; // the line runs from the first dot (20px) to 8px above the bottom
      const top = box.getBoundingClientRect().top;
      stops.current = dots.current.map((dot) => {
        if (!dot) return 1;
        const r = dot.getBoundingClientRect();
        return (r.top + r.height / 2 - top - 20) / length;
      });
      update(scrollYProgress.get());
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function update(progress: number) {
    const last = progress <= 0 ? -1 : stops.current.findLastIndex((stop) => progress >= stop - 0.001);
    setReached((cur) => (cur === last ? cur : last));
  }
  useMotionValueEvent(scrollYProgress, "change", update);

  return (
    <div ref={ref} className="relative min-w-0 flex-[2_1_460px] pl-9">
      <div aria-hidden="true" className="absolute top-5 bottom-2 left-1.75 w-0.5 rounded-full bg-line" />
      <motion.div
        aria-hidden="true"
        style={{ scaleY: fill }}
        className="absolute top-5 bottom-2 left-1.75 w-0.5 origin-top rounded-full bg-linear-to-b from-accent to-accent-2"
      />
      <ol className="flex flex-col gap-8">
        {experience.items.map((item, i) => {
          const on = i <= reached;
          const current = i === reached;
          return (
            <li key={item.title} className="group relative py-1">
              <span
                aria-hidden="true"
                ref={(el) => {
                  dots.current[i] = el;
                }}
                className={`absolute top-3.5 -left-8.5 z-10 size-3 rounded-full border-2 ring-4 ring-surface transition-[background-color,border-color,transform] duration-300 group-hover:scale-125 ${
                  on ? "scale-110 border-accent-2 bg-accent-2" : "border-line bg-surface"
                }`}
              >
                {on ? (
                  <motion.span
                    key={current ? "current" : "done"}
                    className="absolute -inset-0.5 rounded-full bg-accent-2"
                    initial={{ scale: 1, opacity: 0.7 }}
                    animate={{ scale: 2.8, opacity: 0 }}
                    transition={{ duration: 1.2, ease: "easeOut", repeat: current ? Infinity : 1, repeatDelay: 0.4 }}
                  />
                ) : null}
              </span>
              <h4
                className={`mb-1.5 font-display text-[21px] font-semibold tracking-[-0.01em] transition-opacity duration-500 ${on ? "opacity-100" : "opacity-60"}`}
              >
                {item.title}
              </h4>
              <p className={`text-base leading-6.5 text-muted transition-opacity duration-500 ${on ? "opacity-100" : "opacity-60"}`}>
                {item.text}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
