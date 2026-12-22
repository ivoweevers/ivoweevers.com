import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/section-heading";

export function WorkWithMeSection() {
  return (
    <section
      id="work-with-me"
      className="bg-white pt-16 md:pt-20 lg:pt-24 pb-32 md:pb-40 lg:pb-48"
    >
      <Container>
        <div className="max-w-[800px] mx-auto">
          <SectionHeading>Work with me</SectionHeading>

          <p className="mt-6 lg:mt-8 text-subheader">
            As an investor and product builder, I help founders and companies
            build products people keep using.
          </p>

          <div className="mt-10 lg:mt-12 grid gap-8 sm:gap-6 lg:gap-10 sm:grid-cols-2">
            {/* Invest */}
            <div>
              <div className="flex aspect-square w-full items-center justify-center rounded-xl bg-vanilla p-10">
                <Image
                  src="/images/gsv-logo.jpg"
                  alt="Great Stuff Ventures"
                  width={1024}
                  height={576}
                  className="h-auto w-full max-w-[230px] mix-blend-multiply"
                />
              </div>
              <h3 className="mt-5 text-lg md:text-xl font-bold leading-snug">
                I invest in early-stage startups
              </h3>
              <p className="mt-2 text-paragraph">
                I&apos;m a partner at{" "}
                <a
                  href="https://greatstuffventures.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-accent"
                >
                  Great Stuff Ventures
                </a>
                , an Amsterdam-based fund. Together we&apos;ve backed over 40
                companies in fintech, medtech, energy and AI.
              </p>
            </div>

            {/* Share */}
            <div>
              <div className="aspect-square w-full overflow-hidden rounded-xl">
                <Image
                  src="/images/ivo-speaking.jpg"
                  alt="Ivo Weevers speaking at an event"
                  width={1024}
                  height={682}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <h3 className="mt-5 text-lg md:text-xl font-bold leading-snug">
                I share what I&apos;ve learned
              </h3>
              <p className="mt-2 text-paragraph">
                I wrote{" "}
                <Link href="/pocket-winners" className="link-accent">
                  Pocket Winners
                </Link>
                , and I speak to teams, companies and at events, and I mentor
                product builders. It all comes from products I&apos;ve worked on.
              </p>
            </div>
          </div>

          <p className="mt-10 lg:mt-12 text-paragraph">
            If you are building a product or company, please reach out via{" "}
            <a
              href="mailto:ivo@ivoweevers.com"
              className="link-accent"
            >
              email
            </a>{" "}
            or{" "}
            <a
              href="https://linkedin.com/in/ivoweevers"
              target="_blank"
              rel="noopener noreferrer"
              className="link-accent"
            >
              LinkedIn.
            </a>
          </p>
        </div>
      </Container>
    </section>
  );
}
