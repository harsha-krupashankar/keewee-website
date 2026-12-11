import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import Copy from "@/components/sanity/Copy";
import SanityImage from "@/components/sanity/SanityImage";
import type { FractionalCmoPage } from "@/sanity/lib/types";
import SectionHeading from "@/components/SectionHeading";

export default function CmoFounder({ page }: { page: FractionalCmoPage }) {
  if (!page.founderBio?.length) return null;

  return (
    <section className="bg-surface py-14 md:py-24">
      <Container className="flex flex-wrap items-center gap-x-16 gap-y-10">
        {page.founderImage?.asset && (
          <Reveal className="min-w-0 max-w-[400px] flex-[1_1_300px]">
            <SanityImage
              image={page.founderImage}
              width={800}
              sizes="(min-width: 640px) 400px, 100vw"
              className="aspect-[4/5] w-full rounded-[24px] object-cover object-[center_30%]"
            />
          </Reveal>
        )}
        <Reveal delay={60} className="min-w-0 flex-[1.4_1_440px]">
          <SectionHeading value={page.founderHeadline} size="large" />
          {page.founderRole && (
            <p className="mt-4 font-display text-[22px] font-bold leading-tight text-green">
              {page.founderRole}
            </p>
          )}
          <Copy
            value={page.founderBio}
            className="mt-7 font-body text-lg font-medium leading-[1.65] text-body"
          />
          <Copy
            value={page.founderNote}
            className="mt-7 font-body text-base font-medium leading-normal text-body"
          />
        </Reveal>
      </Container>
    </section>
  );
}
