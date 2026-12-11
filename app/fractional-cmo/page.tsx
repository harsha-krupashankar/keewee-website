import type { Metadata } from "next";
import { notFound } from "next/navigation";

import JsonLd from "@/components/JsonLd";
import PerspectiveGate from "@/components/PerspectiveGate";
import SiteShell from "@/components/SiteShell";
import CmoComparison from "@/components/fractional-cmo/CmoComparison";
import CmoCta from "@/components/fractional-cmo/CmoCta";
import CmoDuties from "@/components/fractional-cmo/CmoDuties";
import CmoFaq from "@/components/fractional-cmo/CmoFaq";
import CmoFounder from "@/components/fractional-cmo/CmoFounder";
import CmoHero from "@/components/fractional-cmo/CmoHero";
import CmoSigns from "@/components/fractional-cmo/CmoSigns";
import CmoSteps from "@/components/fractional-cmo/CmoSteps";
import CmoWhatItIs from "@/components/fractional-cmo/CmoWhatItIs";
import { faqPage, fractionalCmoService } from "@/lib/jsonLd";
import { metadataFrom } from "@/lib/metadata";
import { getFractionalCmoPage, getSiteSettings } from "@/sanity/lib/content";
import { PUBLISHED, type FetchOptions } from "@/sanity/lib/live";

export async function generateMetadata(): Promise<Metadata> {
  const [page, settings] = await Promise.all([
    getFractionalCmoPage(PUBLISHED),
    getSiteSettings(PUBLISHED),
  ]);
  return metadataFrom({ seo: page?.seo, settings, path: "/fractional-cmo" });
}

export default function FractionalCmoRoute() {
  return <PerspectiveGate render={(opts) => <Content opts={opts} />} />;
}

async function Content({ opts }: { opts: FetchOptions }) {
  const page = await getFractionalCmoPage(opts);
  if (!page) notFound();

  return (
    <SiteShell opts={opts}>
      <JsonLd data={[fractionalCmoService(page), faqPage(page.faqItems)]} />
      <CmoHero page={page} />
      <CmoWhatItIs page={page} />
      <CmoSigns page={page} />
      <CmoDuties page={page} />
      <CmoSteps page={page} />
      <CmoComparison page={page} />
      <CmoFounder page={page} />
      <CmoFaq page={page} />
      <CmoCta page={page} />
    </SiteShell>
  );
}
