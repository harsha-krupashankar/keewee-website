import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import type { FractionalCmoPage } from "@/sanity/lib/types";
import SectionHeading from "@/components/SectionHeading";

/** A three-column table; on phones each row stacks and repeats its column headings. */
export default function CmoComparison({ page }: { page: FractionalCmoPage }) {
  if (!page.compareRows?.length) return null;

  const head = "px-6 py-5 font-display text-xl font-extrabold";
  const cell = "block px-5 pb-4 sm:table-cell sm:px-6 sm:py-5";
  const cellLabel = "mb-0.5 block font-display text-sm font-bold sm:hidden";

  return (
    <section className="py-14 md:py-24">
      <Container>
        <Reveal>
          <SectionHeading value={page.compareHeadline} className="max-w-[960px]" />
          {page.compareIntro && (
            <p className="mt-6 max-w-[640px] font-body text-lg font-medium leading-relaxed text-body">
              {page.compareIntro}
            </p>
          )}
        </Reveal>

        <div className="mt-10 overflow-hidden rounded-[18px] bg-white md:mt-12">
          <table className="block w-full border-collapse text-left font-body text-base font-medium leading-normal text-body sm:table">
            <thead className="sr-only sm:not-sr-only sm:table-header-group">
              <tr className="border-b-2 border-ink">
                <td className="w-[24%]" />
                <th scope="col" className={`w-[38%] text-green ${head}`}>
                  {page.compareFractionalLabel}
                </th>
                <th scope="col" className={`w-[38%] text-ink ${head}`}>
                  {page.compareFullTimeLabel}
                </th>
              </tr>
            </thead>
            <tbody className="block sm:table-row-group">
              {page.compareRows.map((row) => (
                <tr
                  key={row.label}
                  className="block border-b border-surface last:border-b-0 sm:table-row"
                >
                  <th
                    scope="row"
                    className="block px-5 pb-2 pt-5 font-display text-lg font-bold text-ink sm:table-cell sm:px-6 sm:py-5 sm:text-base"
                  >
                    {row.label}
                  </th>
                  <td className={`text-ink ${cell}`}>
                    <span aria-hidden className={`text-green ${cellLabel}`}>
                      {page.compareFractionalLabel}
                    </span>
                    {row.fractional}
                  </td>
                  <td className={cell}>
                    <span aria-hidden className={`text-ink ${cellLabel}`}>
                      {page.compareFullTimeLabel}
                    </span>
                    {row.fullTime}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  );
}
