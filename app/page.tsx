import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { ServiceStrip } from "@/components/service-strip";
import { Services } from "@/components/services";
import { OurWork } from "@/components/our-work";
import { HowItWorks } from "@/components/how-it-works";
import { Faq } from "@/components/faq";
import { Contact } from "@/components/contact";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <ServiceStrip />
        <Services />
        <OurWork />
        <HowItWorks />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
