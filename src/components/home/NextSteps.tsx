import { nextSteps } from "@/content/site";
import { Container, Heading } from "@/components/ui";
import Reveal from "@/components/Reveal";

/** Three plain steps, so booking a call feels low-risk. */
export default function NextSteps() {
  return (
    <section className="border-b border-line py-24 sm:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Heading className="max-w-md">{nextSteps.heading}</Heading>
          </div>

          <ol className="border-t border-ink/20">
            {nextSteps.steps.map((step, i) => (
              <Reveal
                as="li"
                key={step.title}
                className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-b border-line py-8 sm:grid-cols-[4rem_1fr] sm:py-10"
              >
                <span
                  aria-hidden="true"
                  className="font-display text-3xl font-semibold leading-none text-accent-text sm:text-4xl"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-xl font-semibold leading-snug tracking-[-0.01em] sm:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-lg text-base leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
