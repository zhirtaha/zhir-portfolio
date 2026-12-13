"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { SiGithub } from "react-icons/si";
import { projects, type Project } from "@/lib/data";
import { SectionHeader } from "@/components/ui/section-header";

const spines = [
  { color: "#1f78c1", h: "h-[78%]" },
  { color: "#f05138", h: "h-[64%]" },
  { color: "#ffca28", h: "h-[86%]" },
  { color: "#2a5caa", h: "h-[70%]" },
  { color: "#0b8fb0", h: "h-[92%]" },
  { color: "#16202a", h: "h-[60%]" },
  { color: "#8ecdf2", h: "h-[80%]" },
];

/** Book Finder preview: a search bar over a shelf of books that lift on hover. */
function BooksPreview() {
  return (
    <div className="absolute inset-0 flex flex-col bg-accent-2/40 p-6">
      <div className="flex items-center gap-2.5 self-center rounded-full border border-line bg-surface px-4 py-2.5 text-sm text-muted shadow-[0_10px_24px_-14px_rgba(0,0,0,0.35)]">
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        Search any book…
      </div>
      <div className="mt-auto flex h-[62%] items-end justify-center gap-2 border-b-4 border-ink/70 px-4">
        {spines.map((s, i) => (
          <span
            key={s.color}
            className={`${s.h} w-[11%] max-w-11 rounded-t-md transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:-translate-y-3`}
            style={{ background: s.color, transitionDelay: `${i * 40}ms` }}
          >
            <span className="mx-auto mt-3 block h-1 w-1/2 rounded bg-white/50" />
          </span>
        ))}
      </div>
    </div>
  );
}

/** Portfolio preview: a tiny browser window showing this site's hero. */
function PortfolioPreview() {
  return (
    <div className="absolute inset-0 flex items-end justify-center bg-accent/90 px-6 pt-8">
      <div className="w-full max-w-110 overflow-hidden rounded-t-2xl border border-line bg-bg shadow-[0_-10px_40px_-20px_rgba(0,0,0,0.5)] transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:-translate-y-2">
        <div className="flex items-center gap-1.5 border-b border-line bg-surface px-3 py-2">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-3 h-4 flex-1 rounded-full bg-bg" />
        </div>
        <div className="flex items-center gap-4 p-5">
          <div className="min-w-0 flex-1">
            <p className="font-display text-xl leading-tight font-bold tracking-tight text-ink">
              I build apps,
              <br />
              ship <span className="text-accent">code.</span>
            </p>
            <span className="mt-3 block h-2 w-4/5 rounded bg-line" />
            <span className="mt-1.5 block h-2 w-3/5 rounded bg-line" />
            <span className="mt-3 inline-block h-5 w-20 rounded-full bg-accent" />
          </div>
          <span className="block size-20 shrink-0 overflow-hidden rounded-full bg-accent-2">
            <Image src="/images/zhira-head.png" alt="" width={160} height={160} className="size-full" />
          </span>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1], delay: index * 0.12 }}
      className="group flex flex-col gap-5 rounded-[28px] border border-line bg-surface p-3.5 transition-[transform,border-color] duration-300 hover:-translate-y-1.5 hover:border-accent"
    >
      <div className="relative aspect-16/10 overflow-hidden rounded-[20px]">
        {project.preview === "books" ? <BooksPreview /> : <PortfolioPreview />}
      </div>

      <div className="flex flex-1 flex-col px-2 pb-2">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-2xl font-bold tracking-[-0.02em]">{project.title}</h3>
          <span className="text-xs text-muted">{String(index + 1).padStart(2, "0")}</span>
        </div>
        <p className="mt-2 text-[15px] leading-6 text-muted">{project.description}</p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li key={tag} className="rounded-full border border-line bg-bg px-3 py-1.5 text-xs">
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-2.5 pt-6">
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-4.5 py-2.5 text-sm font-semibold text-bg no-underline transition-transform duration-300 hover:-translate-y-0.5"
            >
              <SiGithub aria-hidden="true" className="size-4" />
              View code
            </a>
          ) : null}
          {project.live ? (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="group/live inline-flex items-center gap-2 rounded-full border border-line px-4.5 py-2.5 text-sm font-semibold text-ink no-underline transition-transform duration-300 hover:-translate-y-0.5"
            >
              Live demo
              <span aria-hidden="true" className="inline-block transition-transform group-hover/live:translate-x-0.75 group-hover/live:-translate-y-0.75">
                ↗
              </span>
            </a>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-290 px-5 pt-18 sm:px-8 sm:pt-28">
      <SectionHeader
        eyebrow="03 — Projects"
        title="Things I've built."
        description="Personal projects I designed and built — code included."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
