type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  id?: string;
};

export function SectionHeading({ eyebrow, title, description, id }: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-16">
      <div className="flex flex-col gap-4">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-primary">{eyebrow}</p>
        <h2
          id={id}
          className="max-w-xl font-display text-4xl font-semibold uppercase leading-[0.95] tracking-tight text-balance [font-stretch:115%] md:text-5xl"
        >
          {title}
        </h2>
      </div>
      <p className="max-w-sm leading-relaxed text-muted-foreground text-pretty">{description}</p>
    </div>
  );
}
