import type { Metadata } from "next";
import { notFound } from "next/navigation";

import PerspectiveGate from "@/components/PerspectiveGate";
import SiteShell from "@/components/SiteShell";
import AboutFounder from "@/components/about/AboutFounder";
import AboutHero from "@/components/about/AboutHero";
import AboutOrigin from "@/components/about/AboutOrigin";
import AboutServices from "@/components/about/AboutServices";
import AboutTalk from "@/components/about/AboutTalk";
import { metadataFrom } from "@/lib/metadata";
import { getAboutPage, getSiteSettings } from "@/sanity/lib/content";
import { PUBLISHED, type FetchOptions } from "@/sanity/lib/live";

export async function generateMetadata(): Promise<Metadata> {
  const [page, settings] = await Promise.all([
    getAboutPage(PUBLISHED),
    getSiteSettings(PUBLISHED),
  ]);
  return metadataFrom({ seo: page?.seo, settings, path: "/about" });
}

export default function AboutRoute() {
  return <PerspectiveGate render={(opts) => <Content opts={opts} />} />;
}

async function Content({ opts }: { opts: FetchOptions }) {
  const page = await getAboutPage(opts);
  if (!page) notFound();

  return (
    <SiteShell opts={opts}>
      <AboutHero page={page} />
      <AboutOrigin page={page} />
      <AboutServices page={page} />
      <AboutFounder page={page} />
      <AboutTalk page={page} />
    </SiteShell>
  );
}
