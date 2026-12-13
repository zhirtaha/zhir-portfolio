import Image from "next/image";
import { navLinks, site } from "@/lib/data";
import { ArrowUpIcon } from "@/components/ui/icons";
import { PingDot } from "@/components/ui/ping-dot";
import { Reveal } from "@/components/ui/reveal";

const linkClass =
  "group inline-flex items-center gap-1.5 text-[15px] text-muted no-underline transition-colors hover:text-ink";

export function Footer() {
  return (
    <footer className="mt-12 overflow-hidden border-t border-line bg-surface">
      <div className="mx-auto max-w-290 px-5 pt-16 sm:px-8">
        <div className="flex flex-wrap justify-between gap-12">
          {/* Brand */}
          <div className="max-w-95 min-w-0 flex-[1_1_300px]">
            <div className="mb-4.5 flex items-center gap-3.5">
              <span className="block size-15 shrink-0 overflow-hidden rounded-full bg-accent-2 transition-transform hover:rotate-[-8deg]">
                <Image src="/images/zhira-head.png" alt={site.name} width={120} height={120} className="size-full" />
              </span>
              <span>
                <span className="block font-display text-[22px] font-bold tracking-[-0.01em]">Zhir</span>
                <span className="block text-sm text-muted">{site.role}</span>
              </span>
            </div>
            <p className="mb-5 text-[15px] leading-6 text-muted">{site.tagline}</p>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-bg py-2 pr-3.5 pl-3 text-xs">
              <PingDot />
              Open to new opportunities
            </span>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-16">
            <nav aria-label="Footer" className="flex flex-col gap-3">
              <span className="mb-1.5 text-xs font-bold tracking-[0.08em] text-muted">NAVIGATE</span>
              {[...navLinks, { label: "Contact", href: "#contact" }].map((l) => (
                <a key={l.href} href={l.href} className={linkClass}>
                  {l.label}
                </a>
              ))}
            </nav>
            <div className="flex flex-col gap-3">
              <span className="mb-1.5 text-xs font-bold tracking-[0.08em] text-muted">CONNECT</span>
              {[
                { label: "Email", href: `mailto:${site.email}` },
                { label: "GitHub", href: site.github },
                { label: "LinkedIn", href: site.linkedin },
              ].map((l) => (
                <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {l.label}
                  <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-0.75 group-hover:-translate-y-0.75">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Back to top */}
          <a
            href="#top"
            aria-label="Back to top"
            className="group flex size-16 shrink-0 items-center justify-center self-start rounded-full bg-ink text-bg no-underline transition-[transform,background-color,color] duration-300 hover:scale-110 hover:bg-accent-2 hover:text-[#111114]"
          >
            <ArrowUpIcon size={22} className="transition-transform group-hover:-translate-y-1" />
          </a>
        </div>

        {/* Big wordmark */}
        <Reveal className="mt-14 text-center font-display text-[clamp(60px,19vw,250px)] leading-[0.8] font-extrabold tracking-tighter whitespace-nowrap select-none">
          <span aria-hidden="true">
            {site.name.split("").map((ch, i) => (
              <span key={i} className="wordmark-letter">
                {ch}
              </span>
            ))}
            <span className="wordmark-letter" style={{ color: "var(--accent-2)", WebkitTextStroke: "1.5px var(--accent-2)" }}>
              .
            </span>
          </span>
        </Reveal>

        <div className="mt-6 flex flex-wrap justify-between gap-3 border-t border-line py-7 text-[13px] text-muted">
          <span>© 2026 Zhir Taha. All rights reserved.</span>
          <span>Designed &amp; built by me with Next.js, Tailwind CSS &amp; Motion</span>
        </div>
      </div>
    </footer>
  );
}
