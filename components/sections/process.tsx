import { processSteps } from "@/lib/data";
import { CheckIcon, CodeIcon, ListenIcon, ShapeIcon, ShipIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";

const icons = { listen: ListenIcon, shape: ShapeIcon, build: CodeIcon, polish: CheckIcon, ship: ShipIcon };

export function Process() {
  return (
    <section id="process" className="mx-auto max-w-290 px-5 pt-18 sm:px-8 sm:pt-28">
      <SectionHeader
        eyebrow="01 — Process"
        title="Here's how I work."
        description="From a rough idea to the App Store — one careful step at a time."
      />

      <Reveal>
        {/* Progress bar that sweeps across the steps */}
        <div aria-hidden="true" className="mb-5 h-0.5 overflow-hidden rounded bg-line">
          <div className="h-full w-0 animate-sweep rounded bg-accent motion-reduce:w-full motion-reduce:animate-none" />
        </div>

        <ol className="grid grid-cols-[repeat(auto-fit,minmax(190px,1fr))] gap-4">
          {processSteps.map((step, i) => {
            const Icon = icons[step.icon];
            return (
              <li
                key={step.title}
                style={{ animationDelay: `${i * 1.5}s` }}
                className="animate-step rounded-[22px] border border-line bg-surface p-5.5 motion-reduce:animate-none"
              >
                <span className="text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                <Icon size={22} className="mt-4.5 mb-3.5 block text-accent" />
                <h3 className="mb-1.5 font-display text-[22px] font-semibold tracking-[-0.01em]">{step.title}</h3>
                <p className="text-sm leading-5.5 text-muted">{step.text}</p>
              </li>
            );
          })}
        </ol>
      </Reveal>
    </section>
  );
}
