import { secondJob } from "@/content/site";
import { Container } from "@/components/ui";
import ScrollRevealText from "@/components/ScrollRevealText";

/** One paragraph that names the problem and fills in as you scroll. */
export default function SecondJob() {
  return (
    <section className="py-24 sm:py-36">
      <Container>
        <ScrollRevealText
          text={secondJob.statement}
          className="max-w-4xl font-display text-[clamp(1.6rem,3.2vw,2.6rem)] font-semibold leading-[1.28] tracking-[-0.02em]"
        />
      </Container>
    </section>
  );
}
