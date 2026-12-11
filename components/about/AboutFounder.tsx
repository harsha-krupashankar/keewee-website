import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import Copy from "@/components/sanity/Copy";
import Headline from "@/components/sanity/Headline";
import SanityImage from "@/components/sanity/SanityImage";
import type { AboutPage } from "@/sanity/lib/types";

/** `id="founder"` is the target of the hero's secondary link. */
export default function AboutFounder({ page }: { page: AboutPage }) {
  if (!page.founderName) return null;

  return (
    <section id="founder" className="bg-green-bg py-14 md:py-28">
      <Container className="flex flex-wrap items-start gap-x-16 gap-y-8">
        {page.founderImage?.asset && (
          <Reveal className="min-w-0 max-w-[440px] flex-[1_1_320px]">
            <SanityImage
              image={page.founderImage}
              width={800}
              sizes="(min-width: 640px) 440px, 100vw"
              className="aspect-[4/5] w-full rounded-[24px] object-cover object-[center_40%]"
            />
          </Reveal>
        )}

        <div className="min-w-0 flex-[1.4_1_460px] max-sm:basis-full">
          <h2 className="font-display text-[clamp(52px,6.6vw,88px)] font-extrabold leading-[0.94] tracking-[-0.04em]">
            {page.founderName}
          </h2>
          {page.founderRole && (
            <p className="mt-4 font-display text-[22px] font-bold leading-tight text-green">
              {page.founderRole}
            </p>
          )}
          <Copy
            value={page.founderBio}
            className="mt-8 font-body text-lg font-medium leading-[1.65] text-body"
          />

          {page.founderQuote && (
            <figure className="mt-11">
              <span
                aria-hidden
                className="block font-display text-[96px] font-extrabold leading-[0.6] text-green"
              >
                “
              </span>
              <blockquote className="mt-2 font-display text-[clamp(26px,2.8vw,34px)] font-extrabold leading-[1.18] tracking-[-0.02em]">
                <Headline value={page.founderQuote} />
              </blockquote>
              {page.founderQuoteBy && (
                <figcaption className="mt-4 font-body text-[15px] font-semibold text-body">
                  {page.founderQuoteBy}
                </figcaption>
              )}
            </figure>
          )}

          <Copy
            value={page.founderNote}
            className="mt-8 font-body text-base font-medium leading-normal text-body [&_a]:border-0 [&_a]:font-bold [&_a]:text-green [&_a:hover]:text-green-dark [&_p]:mb-2.5"
          />
        </div>
      </Container>

      {page.founderEventImage?.asset && (
        <Container className="mt-14 md:mt-28">
          <figure className="mx-auto max-w-[760px] text-center">
            <SanityImage
              image={page.founderEventImage}
              width={1520}
              sizes="(min-width: 840px) 760px, 100vw"
              className="h-auto w-full rounded-[18px]"
            />
            {page.founderEventImage.caption && (
              <figcaption className="mt-3 font-body text-[15px] font-medium leading-normal text-body">
                {page.founderEventImage.caption}
              </figcaption>
            )}
          </figure>
        </Container>
      )}
    </section>
  );
}
