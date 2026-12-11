"use client";

import { motion } from "motion/react";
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

        {/* Timeline */}
        <div className="relative min-w-0 flex-[2_1_460px] pl-9">
          <motion.div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-1.75 w-0.5 origin-top bg-line"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.4, delay: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
          />
          <ol className="flex flex-col gap-8">
            {experience.items.map((item) => (
              <li
                key={item.title}
                className="group relative py-1 transition-transform duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:translate-x-1.5"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-2 -left-9 size-4 rounded-full border-2 border-accent bg-surface transition-[background-color,border-color,transform] duration-300 group-hover:scale-125 group-hover:border-accent-2 group-hover:bg-accent-2"
                />
                <h4 className="mb-1.5 font-display text-[21px] font-semibold tracking-[-0.01em]">{item.title}</h4>
                <p className="text-base leading-6.5 text-muted">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </section>
  );
}
