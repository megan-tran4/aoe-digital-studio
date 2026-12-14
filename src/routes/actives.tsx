import { createFileRoute } from "@tanstack/react-router";
import { PageBanner } from "@/components/page-banner";
import { SiteHeader } from "@/components/site-header";
import { images } from "@/lib/site-data";

export const Route = createFileRoute("/actives")({
  validateSearch: (search: Record<string, unknown>) => ({ major: typeof search["major"] === "string" ? search["major"] : "All" }),
  head: () => ({
    meta: [
      { title: "Sister Spotlight | Alpha Omega Epsilon UIUC" },
      { name: "description", content: "Meet the sisters of Alpha Omega Epsilon and read our Sister Spotlight on chapter president Zoeya Khan." },
      { property: "og:title", content: "Sister Spotlight | Alpha Omega Epsilon UIUC" },
      { property: "og:description", content: "President Zoeya Khan shares her role, favorite part of the position, and advice." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: images.spotlight },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: images.spotlight },
    ],
  }),
  component: ActivesPage,
});

function ActivesPage() {
  return (
    <div className="actives-page">
      <SiteHeader tone="teal" compact />
      <main>
        <PageBanner title="Sister Spotlight" small />
        <img className="spotlight-photo" src={images.spotlight} alt="Zoeya Khan sitting on the steps at UIUC" />
        <article className="spotlight-copy">
          <h2>President: Zoeya Khan</h2>
          <p>About: I work mostly behind the scenes, reviewing policy and bylaws, and completing administrative paperwork for our chapter. I interact with UIUC's Fraternity & Sorority Affairs office, our capital management reporting system, and the national A.O.E. organization.</p>
          <p>Favorite Part: This position is pretty cool because it allows me to look behind the curtain at all the operational components of the sorority. My favorite part is getting to know other Greek Org chapters on campus.</p>
          <p>Advice/Suggestions: My advice is that you have all deadlines written into your normal schedule so you can keep up with the flow of paperwork for our chapter.</p>
        </article>
      </main>
    </div>
  );
}
