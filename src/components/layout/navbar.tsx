"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { navLinks, site } from "@/lib/data";
import { PingDot } from "@/components/ui/ping-dot";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);

  return (
    <div className="sticky top-2 z-50 px-3 pt-2.5 sm:top-3.5 sm:px-5 sm:pt-3.5">
      <motion.header
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
        className="mx-auto flex max-w-280 items-center justify-between gap-3 rounded-full border border-line bg-glass py-2 pr-2 pl-2.5 shadow-[0_12px_36px_-18px_rgba(0,0,0,0.25)] backdrop-blur-[14px] backdrop-saturate-[1.6]"
      >
        {/* Logo */}
        <a href="#top" className="group flex items-center gap-3 no-underline">
          <span className="block size-11.5 shrink-0 overflow-hidden rounded-full bg-accent-2 transition-transform group-hover:rotate-[-8deg]">
            <Image src="/images/zhira-head.png" alt={site.name} width={92} height={92} className="size-full" />
          </span>
          <span className="inline-flex items-baseline font-display text-[22px] leading-none font-extrabold tracking-[-0.04em] transition-[letter-spacing] duration-300 group-hover:tracking-[0.02em] sm:text-[26px]">
            Z<span className="text-accent">T</span>
            <span className="text-accent-2">.</span>
          </span>
        </a>

        {/* Desktop links */}
        <nav aria-label="Main" className="hidden items-center gap-0.5 text-sm font-semibold md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative rounded-full px-4 py-2.5 text-muted no-underline transition-colors after:absolute after:bottom-1.25 after:left-1/2 after:-ml-0.5 after:size-1 after:scale-0 after:rounded-full after:bg-accent-2 after:transition-transform after:duration-300 hover:bg-surface hover:text-ink hover:after:scale-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="flex size-10.5 shrink-0 cursor-pointer flex-col items-center justify-center gap-1.25 rounded-full border border-line bg-surface md:hidden"
          >
            <span className={`block h-0.5 w-4 rounded bg-ink transition-transform ${menuOpen ? "translate-y-[3.5px] rotate-45" : ""}`} />
            <span className={`block h-0.5 w-4 rounded bg-ink transition-transform ${menuOpen ? "translate-y-[-3.5px] -rotate-45" : ""}`} />
          </button>
          <a
            href="#contact"
            className="group hidden items-center gap-2.5 rounded-full bg-ink py-2.75 pr-4.5 pl-3.5 text-sm font-bold text-bg no-underline transition-transform duration-300 hover:-translate-y-0.5 md:inline-flex"
          >
            <PingDot />
            <span>Let&apos;s talk</span>
            <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
          </a>
        </div>
      </motion.header>

      {/* Mobile menu: floats over the page so nothing below it moves */}
      <AnimatePresence>
        {menuOpen ? (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="absolute top-full right-3 left-3 mx-auto sm:right-5 sm:left-5 mt-2.5 flex max-w-280 flex-col gap-0.5 rounded-3xl border border-line bg-glass p-2.5 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.3)] backdrop-blur-[14px] md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={close}
                className="rounded-2xl px-4 py-3.5 text-base font-semibold text-ink no-underline hover:bg-surface"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={close}
              className="group mt-1.5 flex items-center justify-center gap-2.5 rounded-2xl bg-ink px-4 py-3.5 text-base font-bold text-bg no-underline"
            >
              <PingDot />
              Let&apos;s talk
              <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </a>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
