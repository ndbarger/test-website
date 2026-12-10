import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-14 md:px-8 lg:grid-cols-12 lg:gap-8 lg:pb-24 lg:pt-20">
        <div className="flex flex-col justify-center gap-8 lg:col-span-5">
          <p className="rise text-xs font-medium uppercase tracking-[0.3em] text-primary">
            Premium mobile auto detailing
          </p>
          <h1
            id="hero-heading"
            className="rise font-display text-5xl font-semibold uppercase leading-[0.9] tracking-tight text-balance [animation-delay:120ms] [font-stretch:120%] sm:text-6xl xl:text-7xl"
          >
            A better clean.{" "}
            <span className="text-primary">A higher standard.</span>
          </h1>
          <p className="rise max-w-md text-lg leading-relaxed text-muted-foreground text-pretty [animation-delay:240ms]">
            Professional interior and exterior detailing brought directly to your home or
            workplace. Serving Powell and the greater Knoxville area.
          </p>
          <div className="rise flex flex-col gap-3 [animation-delay:360ms] sm:flex-row">
            <a
              href="#contact"
              className="group flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Get a Free Quote
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            <a
              href="#work"
              className="flex items-center justify-center rounded-md border border-border px-6 py-3.5 font-semibold transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              See Our Work
            </a>
          </div>
        </div>

        <figure className="rise relative lg:col-span-7 [animation-delay:200ms]">
          <div className="relative aspect-[4/3] overflow-hidden rounded-md border border-border lg:aspect-[16/11]">
            <Image
              src="/images/hero.png"
              alt="A freshly detailed black luxury sedan parked in a driveway at dusk"
              fill
              priority
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <figcaption className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-4 text-[0.7rem] font-medium uppercase tracking-[0.3em]">
              <span>Powell Premium Detailing</span>
              <span className="flex items-center gap-2 text-primary">
                <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
                Mobile Service
              </span>
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}
