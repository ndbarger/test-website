import { SectionHeading } from "@/components/section-heading";

const steps = [
  {
    title: "Request a Quote",
    description: "Tell us about your vehicle, location, and desired service.",
  },
  {
    title: "Schedule Your Detail",
    description: "Choose a convenient time and location for your appointment.",
  },
  {
    title: "Enjoy the Results",
    description: "We'll arrive at your location and take care of the rest.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="scroll-mt-20 border-t border-border py-20 md:py-28"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-5 md:px-8">
        <SectionHeading
          id="process-heading"
          eyebrow="How It Works"
          title="Premium care. Made simple."
          description="Professional detailing without the inconvenience of visiting a shop."
        />
        <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((step, i) => (
            <li key={step.title} className="flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-primary font-display text-sm font-semibold text-primary [font-stretch:115%]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span aria-hidden="true" className="h-px flex-1 bg-border" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-display text-xl font-semibold uppercase tracking-tight [font-stretch:115%]">
                  {step.title}
                </h3>
                <p className="leading-relaxed text-muted-foreground">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
