import { Plus } from "lucide-react";

const faqs = [
  {
    q: "How much does detailing cost?",
    a: "Pricing depends on your vehicle and selected service. Contact us for a personalized quote.",
  },
  {
    q: "Do you offer mobile detailing?",
    a: "Yes, we travel to homes and suitable workplaces throughout the greater Knoxville area.",
  },
  {
    q: "How should I prepare my vehicle?",
    a: "Please remove personal belongings and valuables before your appointment.",
  },
];

export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-20 border-t border-border bg-card py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-4">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-primary">FAQ</p>
          <h2
            id="faq-heading"
            className="font-display text-4xl font-semibold uppercase leading-[0.95] tracking-tight text-balance [font-stretch:115%] md:text-5xl"
          >
            Common questions.
          </h2>
        </div>
        <div className="flex flex-col border-t border-border lg:col-span-8">
          {faqs.map((faq) => (
            <details key={faq.q} className="group border-b border-border">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-lg font-medium [font-stretch:110%] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
                {faq.q}
                <Plus
                  className="size-5 shrink-0 text-primary transition-transform duration-300 group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="max-w-2xl pb-6 leading-relaxed text-muted-foreground">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
