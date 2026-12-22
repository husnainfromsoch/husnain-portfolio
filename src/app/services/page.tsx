import type { Metadata } from "next";
import { services, servicesPage, servicesSection, site } from "@/content/site";
import { Container, Heading } from "@/components/ui";
import ChatCta from "@/components/ChatCta";
import Reveal from "@/components/Reveal";
import Faq from "@/components/home/Faq";
import ServiceJumpNav from "@/components/services/ServiceJumpNav";
import ServiceBlock from "@/components/services/ServiceBlock";
import ServicesOrbit from "@/components/services/ServicesOrbit";

export const metadata: Metadata = {
  title: `Services — ${site.brandFull}`,
  description: servicesSection.sub,
};

export default function ServicesPage() {
  return (
    <>
      {/* ----------------------------- PAGE HERO ----------------------------- */}
      <section className="pb-10 pt-28 sm:pb-14 sm:pt-36">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
            <Reveal>
              <Heading as="h1" className="max-w-3xl">
                {servicesSection.heading}
              </Heading>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/75 sm:text-lg">
                {servicesSection.sub}
              </p>
            </Reveal>
            <Reveal delay={0.15} className="mx-auto w-full max-w-[320px] sm:max-w-[380px] lg:max-w-none">
              <ServicesOrbit />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Sticky filter bar: jump to a service, highlights the one in view */}
      <Container>
        <ServiceJumpNav services={services} />
      </Container>

      {/* --------------------------- SERVICE BLOCKS --------------------------- */}
      {services.map((service, i) => (
        <ServiceBlock key={service.slug} service={service} reversed={i % 2 === 1} />
      ))}

      {/* ------------------------------ CHAT CTA ------------------------------ */}
      <ChatCta
        headingStart={servicesPage.chatCta.headingStart}
        headingAccent={servicesPage.chatCta.headingAccent}
        text={servicesPage.chatCta.text}
        secondary={servicesPage.chatCta.secondary}
      />

      <Faq />
    </>
  );
}
