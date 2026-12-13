import Image from "next/image";
import { site } from "@/lib/data";
import { Reveal } from "@/components/ui/reveal";

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-290 px-5 pb-12 sm:px-8">
      <Reveal className="relative overflow-hidden rounded-3xl bg-ink px-5.5 py-10 text-bg sm:rounded-[36px] sm:px-12 sm:py-18">
        <div
          aria-hidden="true"
          className="absolute -top-30 -right-30 size-95 animate-spin-slow rounded-full border border-dashed border-current opacity-25 motion-reduce:animate-none"
        />
        <Image
          src="/images/zhira-avatar.png"
          alt=""
          aria-hidden="true"
          width={420}
          height={792}
          className="absolute right-14 bottom-0 hidden h-91.5 w-auto md:block"
        />

        <p className="relative mb-4.5 text-[13px] font-bold tracking-[0.08em] uppercase opacity-75">06 — Contact</p>
        <h2 className="relative mb-9 max-w-190 font-display text-[clamp(36px,5vw,64px)] leading-[1.02] font-bold tracking-[-0.03em] md:pr-55">
          Have an app in mind? Let&apos;s make it real.
        </h2>
        <div className="relative flex flex-wrap gap-3">
          <a
            href={`mailto:${site.email}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-full bg-accent-2 px-6.5 py-4 text-[15px] font-semibold text-[#111114] no-underline transition-transform duration-300 hover:-translate-y-0.75"
          >
            {site.email} <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
          </a>
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-current px-6.5 py-4 text-[15px] font-semibold text-bg no-underline transition-transform duration-300 hover:-translate-y-0.75"
          >
            GitHub
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-current px-6.5 py-4 text-[15px] font-semibold text-bg no-underline transition-transform duration-300 hover:-translate-y-0.75"
          >
            LinkedIn
          </a>
        </div>
      </Reveal>
    </section>
  );
}
