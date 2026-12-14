import { createFileRoute } from "@tanstack/react-router";
import { PageBanner } from "@/components/page-banner";
import { SiteHeader } from "@/components/site-header";
import { images } from "@/lib/site-data";

export const Route = createFileRoute("/recruitment/family-trees")({
  head: () => ({
    meta: [
      { title: "Family Trees | Alpha Omega Epsilon UIUC" },
      { name: "description", content: "Explore the close-knit big/little family trees within the Alpha Omega Epsilon Theta Chapter sisterhood." },
      { property: "og:title", content: "Family Trees | Alpha Omega Epsilon UIUC" },
      { property: "og:description", content: "See the active A.O.E. families formed through big/little pairings." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: images.blueBanner },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: images.blueBanner },
    ],
  }),
  component: FamilyTreesPage,
});

function FamilyTreesPage() {
  return (
    <div className="family-page">
      <SiteHeader tone="teal" />
      <main>
        <PageBanner title="Family Trees" />
        <p className="family-intro">Part of our sisterhood at A.O.E. is our more close-knit mini families formed by big/little pairings. Below you can see a graph of our active family trees.</p>
        <div className="family-tree-wrap"><img src={images.familyTree} alt="Diagram of active Alpha Omega Epsilon big and little family trees" /></div>
      </main>
    </div>
  );
}
