import Container from "@/components/Container";
import Copy from "@/components/sanity/Copy";
import type { FractionalCmoPage } from "@/sanity/lib/types";
import SectionHeading from "@/components/SectionHeading";

/** Answers stay open here, unlike the accordion used elsewhere: the list is short. */
export default function CmoFaq({ page }: { page: FractionalCmoPage }) {
  if (!page.faqItems?.length) return null;

  return (
    <section className="py-14 md:py-24">
      <Container className="flex flex-wrap gap-x-16 gap-y-10">
        <SectionHeading value={page.faqHeadline} className="flex-[1_1_280px]" />
        <div className="flex flex-[2_1_480px] flex-col gap-10">
          {page.faqItems.map((item) => (
            <div key={item.question}>
              <h3 className="font-display text-2xl font-bold leading-tight tracking-[-0.01em]">
                {item.question}
              </h3>
              <Copy
                value={item.answer}
                className="mt-2.5 font-body text-base font-medium leading-[1.65] text-body"
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
