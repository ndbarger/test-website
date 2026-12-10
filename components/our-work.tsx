import Image from "next/image";
import { SectionHeading } from "@/components/section-heading";

const work = [
  {
    title: "Interior Refresh",
    description: "Clean upholstery, spotless surfaces, and a refreshed cabin.",
    image: "/images/interior.png",
    alt: "Clean tan leather seats and dashboard inside a detailed car",
  },
  {
    title: "Premium Exterior",
    description: "Glossy paintwork, clean wheels, and a refined finish.",
    image: "/images/exterior.png",
    alt: "Polished wheel and glossy paint with water beading after a hand wash",
  },
  {
    title: "Complete Transformation",
    description: "Comprehensive automotive care, inside and out.",
    image: "/images/full-detail.png",
    alt: "Detailer hand washing an SUV in a home driveway",
  },
];

export function OurWork() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="scroll-mt-20 border-t border-border bg-card py-20 md:py-28"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-5 md:px-8">
        <SectionHeading
          id="work-heading"
          eyebrow="Our Work"
          title="Results that speak for themselves."
          description="Discover the difference professional automotive care can make."
        />
        <ul className="grid gap-6 md:grid-cols-3">
          {work.map((item, i) => (
            <li key={item.title} className="group flex flex-col gap-5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-md border border-border">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex gap-4">
                <span className="font-display text-sm font-semibold text-primary [font-stretch:115%]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-xl font-semibold uppercase tracking-tight [font-stretch:115%]">
                    {item.title}
                  </h3>
                  <p className="leading-relaxed text-muted-foreground">{item.description}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
