import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Headline from "@/components/sanity/Headline";
import type { AboutPage } from "@/sanity/lib/types";

/** Left indents the story lines step through, repeating if there are more lines. */
const INDENT = ["", "md:ml-[8%]", "md:ml-[16%]", "md:ml-[24%]", "md:ml-[12%]"];

export default function AboutOrigin({ page }: { page: AboutPage }) {
  if (!page.originHeadline?.length && !page.originLines?.length) return null;

  return (
    <section className="bg-ink py-16 text-paper md:py-32">
      <Container>
        <SectionHeading value={page.originHeadline} size="huge" className="max-w-[1000px]" />

        <div className="mt-12 flex flex-col gap-7 md:mt-24 md:gap-11">
          {page.originLines?.map((line, i) => (
            <Reveal key={line._key} className={INDENT[i % INDENT.length]}>
              <p className="flex max-w-[900px] flex-wrap items-baseline gap-x-5 gap-y-2.5 font-display text-[clamp(24px,3vw,40px)] font-bold leading-[1.15] tracking-[-0.02em]">
                <span>
                  <Headline value={line.text} />
                </span>
                {line.aside && (
                  <span className="font-mono text-sm font-normal tracking-normal text-lime">
                    {line.aside}
                  </span>
                )}
              </p>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-end justify-between gap-x-18 gap-y-6 md:mt-24">
          {page.originBody && (
            <p className="max-w-[620px] flex-[1_1_440px] font-body text-[clamp(20px,1.8vw,24px)] font-medium leading-[1.55] text-dark-text">
              {page.originBody}
            </p>
          )}
          {page.originClosing && (
            <p className="max-w-[500px] flex-[1_1_360px] font-display text-[clamp(24px,2.3vw,30px)] font-bold leading-tight text-lime">
              {page.originClosing}
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
