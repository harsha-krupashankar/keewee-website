import Button from "@/components/Button";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import Copy from "@/components/sanity/Copy";
import Headline from "@/components/sanity/Headline";
import type { ChecklistsPage } from "@/sanity/lib/types";

/** Full-bleed ink band closing `/checklists`: pitch on the left, call button on the right. */
export default function ChecklistsCta({ page }: { page: ChecklistsPage }) {
  if (!page.ctaHeadline && !page.ctaButton) return null;

  return (
    <section className="bg-ink text-paper">
      <Container>
        <Reveal className="flex flex-wrap items-end gap-x-16 gap-y-8 py-14">
          <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-4.5">
            <h2 className="font-display text-[clamp(40px,5vw,60px)] font-extrabold leading-[0.98] tracking-[-0.035em] text-paper text-pretty">
              <Headline value={page.ctaHeadline} />
            </h2>
            <Copy
              value={page.ctaBody}
              tone="dark"
              className="max-w-[540px] font-body text-lg font-medium leading-[1.55] text-dark-text"
            />
          </div>
          {page.ctaButton && (
            <Button
              href={page.ctaButton.href}
              variant="primary-on-dark"
              className="px-8 py-4 text-lg"
            >
              {page.ctaButton.label}
            </Button>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
