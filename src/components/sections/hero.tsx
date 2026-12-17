"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring } from "motion/react";
import { PingDot } from "@/components/ui/ping-dot";
import { ReloadIcon } from "@/components/ui/icons";
import { FiFileText } from "react-icons/fi";
import { site } from "@/lib/data";

const ease = [0.2, 0.8, 0.2, 1] as const;

// Each word blurs and slides up in turn.
function Word({ children, delay, className }: { children: React.ReactNode; delay: number; className?: string }) {
  return (
    <motion.span
      className={`inline-block ${className ?? ""}`}
      initial={{ opacity: 0, y: "60%", filter: "blur(8px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </motion.span>
  );
}

function Fade({ children, delay, className }: { children: React.ReactNode; delay: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

const floatLoop = { duration: 6, repeat: Infinity, ease: "easeInOut" } as const;

export function Hero() {
  // Mouse-driven 3D tilt for the avatar area.
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 150, damping: 15 });
  const rotateY = useSpring(ry, { stiffness: 150, damping: 15 });

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 14);
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 18);
  }
  function onLeave() {
    rx.set(0);
    ry.set(0);
  }

  return (
    <section id="top" className="relative overflow-x-clip">
      <div className="relative mx-auto flex max-w-290 flex-wrap items-center justify-between gap-14 px-5 pt-8 sm:gap-12 sm:px-8 sm:pt-14">
        {/* Text */}
        <div className="min-w-0 flex-[1_1_520px]">
          <Fade delay={0.1} className="inline-flex">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface py-2 pr-3.5 pl-3 text-xs">
              <PingDot />
              Available for new projects
            </span>
          </Fade>

          <h1 className="mt-7 mb-6 font-display text-[clamp(38px,10.5vw,72px)] leading-[1.02] font-bold tracking-[-0.03em]">
            <Word delay={0.2}>I</Word> <Word delay={0.28}>build</Word> <Word delay={0.36}>apps,</Word>
            <br />
            <Word delay={0.44}>craft</Word> <Word delay={0.52}>UI</Word>{" "}
            <Word delay={0.6} className="text-muted">
              &amp;
            </Word>
            <br />
            <Word delay={0.68}>ship</Word>{" "}
            <span className="relative inline-block">
              <Word delay={0.76} className="text-accent">
                code.
              </Word>
              <svg
                aria-hidden="true"
                viewBox="0 0 300 24"
                preserveAspectRatio="none"
                className="absolute -bottom-2.5 left-0 h-4.5 w-full"
              >
                <motion.path
                  d="M4 16 C 40 4, 70 22, 110 12 S 180 4, 220 14 S 280 20, 296 8"
                  fill="none"
                  strokeWidth={7}
                  strokeLinecap="round"
                  className="stroke-accent-2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.2, delay: 1.1, ease: "easeOut" }}
                />
              </svg>
            </span>
          </h1>

          <Fade delay={0.9}>
            <p className="mb-9 max-w-125 text-[19px] leading-7.5 text-muted">
              I&apos;m Zhir Taha — a mobile app developer building fast, polished apps for iOS and Android, with clean
              architecture and smooth motion.
            </p>
          </Fade>

          <Fade delay={1.05} className="flex flex-wrap gap-3">
            <a
              href="#experience"
              className="group rounded-full bg-accent px-6.5 py-4 text-[15px] font-semibold text-on-accent no-underline transition-[transform,box-shadow] duration-300 hover:-translate-y-0.75 hover:shadow-[0_12px_28px_-10px_var(--accent)]"
            >
              My experience <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a
              href={site.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6.5 py-4 text-[15px] font-semibold text-ink no-underline transition-transform duration-300 hover:-translate-y-0.75"
            >
              <FiFileText aria-hidden="true" className="size-4.5 text-accent transition-transform duration-300 group-hover:-rotate-6" />
              My CV
              <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-0.75 group-hover:-translate-y-0.75">
                ↗
              </span>
            </a>
          </Fade>
        </div>

        {/* Avatar visual */}
        <Fade delay={0.5} className="relative h-112.5 w-full max-w-110 min-w-0 flex-[0_1_440px] sm:h-130">
          <div onMouseMove={onMove} onMouseLeave={onLeave} className="absolute inset-0">
            {/* Slowly turning dashed ring */}
            <div
              aria-hidden="true"
              className="absolute top-1/2 left-1/2 -mt-52.5 -ml-52.5 size-105 animate-spin-slow max-sm:-mt-40 max-sm:-ml-40 max-sm:size-80 rounded-full border border-dashed border-line motion-reduce:animate-none"
            >
              <span className="absolute -top-1.5 left-1/2 -ml-1.5 size-3 rounded-full bg-accent" />
              <span className="absolute bottom-15 left-3.5 size-2 rounded-full bg-accent-2" />
            </div>

            <motion.div style={{ rotateX, rotateY, transformPerspective: 1100 }} className="absolute inset-0">
              {/* Avatar on a circle, head popping out above it */}
              <motion.div
                animate={{ y: [0, -14, 0] }}
                transition={floatLoop}
                className="absolute top-2.5 left-1/2 -ml-42.5 h-125 w-85 max-sm:origin-top max-sm:scale-[0.85]"
              >
                <div className="absolute inset-x-0 bottom-0 h-85 rounded-full bg-accent-2" />
                <div className="absolute inset-0 overflow-hidden rounded-b-[170px]">
                  <Image
                    src="/images/zhira-avatar.png"
                    alt="3D avatar of Zhira"
                    width={420}
                    height={792}
                    loading="eager"
                    fetchPriority="high"
                    className="absolute bottom-0 left-11.25 h-117.5 w-auto"
                  />
                </div>
              </motion.div>

              {/* Speech bubble */}
              <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 14, delay: 1.3 }}
                className="absolute top-9 left-1.5 rounded-[18px] rounded-bl-sm bg-ink px-4 py-3 font-display text-base font-semibold text-bg shadow-[0_16px_30px_-16px_rgba(0,0,0,0.5)]"
              >
                <span className="inline-block origin-[70%_80%] animate-wave motion-reduce:animate-none">Hey,</span>{" "}
                I&apos;m Zhir!
              </motion.div>

              {/* Hot reload card */}
              <motion.div
                animate={{ y: [0, -14, 0] }}
                transition={{ ...floatLoop, delay: 3 }}
                className="absolute top-24 -right-2.5 flex items-center max-sm:top-0 max-sm:right-0 gap-3 rounded-2xl border border-line bg-surface py-3 pr-4 pl-3 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.3)]"
              >
                <span className="flex size-9 items-center justify-center rounded-[11px] bg-accent-2 text-[#111114]">
                  <ReloadIcon size={18} className="animate-reload motion-reduce:animate-none" />
                </span>
                <span className="text-[13px] leading-4.25">
                  <strong className="font-semibold">Hot reload</strong>
                  <br />
                  <span className="font-mono text-[11px] text-muted">changes applied ✓</span>
                </span>
              </motion.div>

              {/* Typing code card */}
              <motion.div
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-4 left-0 rounded-2xl border border-[#2a2a33] bg-code px-4.5 py-4 font-mono text-xs leading-5 text-[#e6e6ea] shadow-[0_24px_50px_-20px_rgba(0,0,0,0.5)] sm:bottom-17.5 sm:-left-6"
              >
                <div className="type-line" style={{ "--n": 24, animationDelay: "1.2s" } as React.CSSProperties}>
                  <span className="text-[#c792ea]">class</span> <span className="text-[#82aaff]">Zhira</span>{" "}
                  <span className="text-[#c792ea]">extends</span>
                </div>
                <div className="type-line" style={{ "--n": 21, animationDelay: "2.3s" } as React.CSSProperties}>
                  &nbsp;&nbsp;<span className="text-[#ffcb6b]">StatelessWidget</span> {"{"}
                </div>
                <div className="type-line" style={{ "--n": 24, animationDelay: "3.4s" } as React.CSSProperties}>
                  &nbsp;&nbsp;build(<span className="text-[#f78c6c]">ctx</span>) =&gt;{" "}
                  <span className="text-[#c3e88d]">Joy()</span>;
                  <span className="animate-blink text-accent-2">▍</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </Fade>
      </div>
    </section>
  );
}
