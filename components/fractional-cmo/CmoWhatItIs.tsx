import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import Copy from "@/components/sanity/Copy";
import SanityImage from "@/components/sanity/SanityImage";
import type { FractionalCmoPage } from "@/sanity/lib/types";
import SectionHeading from "@/components/SectionHeading";

export default function CmoWhatItIs({ page }: { page: FractionalCmoPage }) {
  if (!page.whatHeadline && !page.whatBody) return null;

  return (
    <section className="bg-white py-14 md:py-24">
      <Container className="flex flex-wrap items-center gap-x-16 gap-y-10">
        {page.whatImage?.asset && (
          <Reveal className="min-w-0 max-w-[540px] flex-[1_1_380px]">
            <SanityImage
              image={page.whatImage}
              width={1080}
              sizes="(min-width: 1024px) 500px, 100vw"
              className="h-auto w-full rounded-[24px]"
            />
          </Reveal>
        )}
        <Reveal delay={60} className="min-w-0 flex-[1.2_1_440px]">
          <SectionHeading value={page.whatHeadline} />
          <Copy
            value={page.whatBody}
            className="mt-7 font-body text-lg font-medium leading-[1.65] text-body"
          />
        </Reveal>
      </Container>
    </section>
  );
}
