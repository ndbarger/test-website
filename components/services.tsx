import { SectionHeading } from "@/components/section-heading";

const services = [
  {
    title: "Interior Detailing",
    description:
      "Deep cleaning of seats, carpets, interior surfaces, and glass for a refreshed cabin.",
  },
  {
    title: "Exterior Detailing",
    description:
      "Professional hand washing, wheel cleaning, and exterior care for a spotless finish.",
  },
  {
    title: "Full Detail",
    description:
      "Complete interior and exterior detailing for a vehicle that looks and feels refreshed.",
  },
];

export function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-5 md:px-8">
        <SectionHeading
          id="services-heading"
          eyebrow="About & Services"
          title="Precision in every detail."
          description="We provide premium automotive detailing for daily drivers, luxury vehicles, and everything in between. Exceptional care, wherever you are."
        />
        <ol className="grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-3">
          {services.map((service, i) => (
            <li
              key={service.title}
              className="group flex flex-col gap-10 bg-background p-8 transition-colors hover:bg-card md:p-10"
            >
              <span className="font-display text-sm font-semibold text-primary [font-stretch:115%]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex flex-col gap-3">
                <h3 className="font-display text-2xl font-semibold uppercase tracking-tight [font-stretch:115%]">
                  {service.title}
                </h3>
                <p className="leading-relaxed text-muted-foreground">{service.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
