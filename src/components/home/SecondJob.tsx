import { secondJob } from "@/content/site";
import { Container } from "@/components/ui";
import HandNote from "@/components/home/HandNote";
import ScrollRevealText from "@/components/ScrollRevealText";

/** One paragraph that names the problem and fills in as you scroll,
    with a handwritten note pointing at it. */
export default function SecondJob() {
  return (
    <section className="py-24 sm:py-36">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-6">
          <ScrollRevealText
            text={secondJob.statement}
            className="max-w-4xl font-display text-[clamp(1.6rem,3.2vw,2.6rem)] font-semibold leading-[1.28] tracking-[-0.02em]"
          />
          <HandNote text={secondJob.note} className="lg:translate-y-10" />
        </div>
      </Container>
    </section>
  );
}
