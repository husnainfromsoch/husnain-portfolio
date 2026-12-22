import { testimonials, testimonialsSection } from "@/content/site";
import { Container, SectionIntro } from "@/components/ui";
import Reveal from "@/components/Reveal";
import VoiceTestimonial from "@/components/ui/voice-testimonial";

/* Live site: only quotes the client has approved. Local preview: all of them. */
const visible =
  process.env.NODE_ENV === "production"
    ? testimonials.filter((t) => t.approved)
    : testimonials;

export default function Testimonials() {
  if (visible.length === 0) return null;

  return (
    <section className="border-b border-line py-24 sm:py-32">
      <Container>
        <SectionIntro
          heading={testimonialsSection.heading}
          sub={testimonialsSection.sub}
        />

        <Reveal delay={0.1} className="mt-14">
          <VoiceTestimonial testimonials={visible} />
        </Reveal>
      </Container>
    </section>
  );
}
