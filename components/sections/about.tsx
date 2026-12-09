import { Reveal } from "@/components/ui/reveal";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-290 px-5 pb-18 sm:px-8 sm:pb-28">
      <Reveal className="max-w-205">
        <p className="mb-3.5 text-[13px] font-bold tracking-[0.08em] text-accent uppercase">05 — About</p>
        <h2 className="mb-6 font-display text-[clamp(32px,4vw,48px)] leading-[1.05] font-bold tracking-[-0.03em]">
          Code that&apos;s clean. Apps that feel effortless.
        </h2>
        <p className="mb-4 text-lg leading-7.5 text-muted">
          I&apos;m a mobile app developer who builds Flutter apps used by real customers every day. I care about solid
          architecture, thoughtful motion and onboarding flows people actually finish.
        </p>
        <p className="text-lg leading-7.5 text-muted">
          Right now I&apos;m also learning SwiftUI to go deeper on native iOS.
        </p>
      </Reveal>
    </section>
  );
}
