"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ArrowUpIcon, CheckIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";

const HOLD_MS = 1400;
const RING = 2 * Math.PI * 78; // circumference of the progress ring

/** "Press and hold to ship" — shows off the small interaction details. */
function HoldToShip() {
  const [holding, setHolding] = useState(false);
  const [shipped, setShipped] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  function start() {
    if (shipped || holding) return;
    setHolding(true);
    timer.current = setTimeout(() => {
      setHolding(false);
      setShipped(true);
    }, HOLD_MS);
  }
  function cancel() {
    if (!holding) return;
    if (timer.current) clearTimeout(timer.current);
    setHolding(false);
  }

  return (
    <div className="relative flex h-85 min-w-70 flex-[0_1_380px] items-center justify-center overflow-hidden rounded-[28px] border border-line bg-bg">
      <AnimatePresence mode="wait">
        {shipped ? (
          <motion.div
            key="shipped"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ type: "spring", stiffness: 300, damping: 16 }}
            className="p-6 text-center"
          >
            <div className="mx-auto mb-4 flex size-18 items-center justify-center rounded-full bg-accent-2 text-[#111114]">
              <CheckIcon size={34} />
            </div>
            <p className="mb-1.5 font-display text-[26px] font-bold tracking-[-0.02em]">Shipped!</p>
            <p className="mb-5 text-xs text-muted">v1.0 · iOS + Android</p>
            <button
              type="button"
              onClick={() => setShipped(false)}
              className="cursor-pointer rounded-full border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink"
            >
              Ship again
            </button>
          </motion.div>
        ) : (
          <motion.button
            key="hold"
            type="button"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: holding ? 0.93 : 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            whileHover={{ scale: holding ? 0.93 : 1.03 }}
            onPointerDown={start}
            onPointerUp={cancel}
            onPointerLeave={cancel}
            onKeyDown={(e) => {
              if ((e.key === " " || e.key === "Enter") && !e.repeat) {
                e.preventDefault();
                start();
              }
            }}
            onKeyUp={cancel}
            className="relative size-42 cursor-pointer touch-none rounded-full bg-ink text-bg select-none"
          >
            <svg aria-hidden="true" width="168" height="168" viewBox="0 0 168 168" className="absolute inset-0 -rotate-90">
              <circle cx="84" cy="84" r="78" fill="none" strokeWidth="6" className="stroke-line opacity-35" />
              <circle
                cx="84"
                cy="84"
                r="78"
                fill="none"
                strokeWidth="6"
                strokeLinecap="round"
                className="stroke-accent-2"
                style={{
                  strokeDasharray: RING,
                  strokeDashoffset: holding ? 0 : RING,
                  transition: holding ? `stroke-dashoffset ${HOLD_MS}ms linear` : "stroke-dashoffset .35s ease-out",
                }}
              />
            </svg>
            <span className="relative flex flex-col items-center gap-1.5 font-display text-xl font-bold">
              <ArrowUpIcon size={26} />
              Hold to ship
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

export function MotionDemo() {
  return (
    <section id="motion" className="mx-auto max-w-290 px-5 pb-18 sm:px-8 sm:pb-28">
      <Reveal className="flex flex-wrap items-center gap-7 rounded-3xl border border-line bg-surface px-5.5 py-7 sm:gap-12 sm:rounded-[36px] sm:px-12 sm:py-14">
        <div className="min-w-0 flex-[1_1_360px]">
          <p className="mb-3.5 text-[13px] font-bold tracking-[0.08em] text-accent uppercase">05 — Motion</p>
          <h2 className="mb-4.5 font-display text-[clamp(34px,4.2vw,52px)] leading-[1.02] font-bold tracking-[-0.03em]">
            Apps you can feel.
          </h2>
          <p className="mb-5 max-w-105 text-[17px] leading-7 text-muted">
            Small details — a press, a hold, a little bounce — are what make an app feel premium. Try it: press and
            hold the button.
          </p>
          <p className="text-xs text-muted">Hold · Release early to cancel</p>
        </div>
        <HoldToShip />
      </Reveal>
    </section>
  );
}
