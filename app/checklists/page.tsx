import type { Metadata } from "next";
import { notFound } from "next/navigation";

import PerspectiveGate from "@/components/PerspectiveGate";
import SiteShell from "@/components/SiteShell";
import ChecklistsCta from "@/components/checklists/ChecklistsCta";
import ChecklistsHub from "@/components/checklists/ChecklistsHub";
import Copy from "@/components/sanity/Copy";
import Headline from "@/components/sanity/Headline";
import { metadataFrom } from "@/lib/metadata";
import { getChecklistsPage, getSiteSettings } from "@/sanity/lib/content";
import { PUBLISHED, type FetchOptions } from "@/sanity/lib/live";

export async function generateMetadata(): Promise<Metadata> {
  const [page, settings] = await Promise.all([
    getChecklistsPage(PUBLISHED),
    getSiteSettings(PUBLISHED),
  ]);
  return metadataFrom({ seo: page?.seo, settings, path: "/checklists" });
}

export default function ChecklistsRoute() {
  return <PerspectiveGate render={(opts) => <Content opts={opts} />} />;
}

async function Content({ opts }: { opts: FetchOptions }) {
  const page = await getChecklistsPage(opts);
  if (!page?.checklists?.length) notFound();

  return (
    <SiteShell opts={opts}>
      {/* Portable Text renders on the server; the client hub only places it. */}
      <ChecklistsHub
        page={page}
        headline={<Headline value={page.heroHeadline} />}
        intro={
          <Copy
            value={page.heroIntro}
            className="max-w-[560px] font-body text-lg font-medium leading-[1.55] text-body sm:text-xl"
          />
        }
      />
      <ChecklistsCta page={page} />
    </SiteShell>
  );
}
