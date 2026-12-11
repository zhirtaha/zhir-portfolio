import { Reveal } from "./reveal";

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeader({ eyebrow, title, description }: SectionHeaderProps) {
  return (
    <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4 md:mb-12">
      <div>
        <p className="mb-3.5 text-[13px] font-bold tracking-[0.08em] text-accent uppercase">{eyebrow}</p>
        <h2 className="font-display text-[clamp(36px,4.5vw,56px)] leading-none font-bold tracking-[-0.03em]">
          {title}
        </h2>
      </div>
      {description ? <p className="m-0 max-w-90 text-base leading-6.5 text-muted">{description}</p> : null}
    </Reveal>
  );
}
