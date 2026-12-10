import { QuoteForm } from "@/components/quote-form";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 border-t border-border py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col gap-6 lg:col-span-5">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-primary">Contact</p>
          <h2
            id="contact-heading"
            className="font-display text-4xl font-semibold uppercase leading-[0.95] tracking-tight text-balance [font-stretch:115%] md:text-6xl"
          >
            Give your vehicle the care it deserves.
          </h2>
          <p className="max-w-md text-lg leading-relaxed text-muted-foreground text-pretty">
            {"Tell us about your vehicle and we'll help you find the right detailing service."}
          </p>
        </div>
        <div className="lg:col-span-7">
          <QuoteForm />
        </div>
      </div>
    </section>
  );
}
