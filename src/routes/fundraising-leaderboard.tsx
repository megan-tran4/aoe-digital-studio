import { createFileRoute } from "@tanstack/react-router";
import { PageBanner } from "@/components/page-banner";
import { SiteHeader } from "@/components/site-header";
import { images } from "@/lib/site-data";

export const Route = createFileRoute("/fundraising-leaderboard")({
  head: () => ({
    meta: [
      { title: "Fundraising Leaderboard | Alpha Omega Epsilon UIUC" },
      { name: "description", content: "See the current Alpha Omega Epsilon Theta Chapter fundraising leaderboard." },
      { property: "og:title", content: "Fundraising Leaderboard | Alpha Omega Epsilon UIUC" },
      { property: "og:description", content: "Current fundraising totals for A.O.E. Theta Chapter sisters." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: images.roseBanner },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: images.roseBanner },
    ],
  }),
  component: FundraisingPage,
});

function FundraisingPage() {
  return (
    <div className="secondary-page fundraising-page">
      <SiteHeader tone="rose" />
      <main>
        <PageBanner title="Fundraising Leaderboard" tone="rose" />
        <ol className="leaderboard-list">
          <li><strong>Mary Palid</strong><span>$2,000,000,000,000.00</span></li>
          <li><strong>Anna Grigorescu</strong><span>$6.50</span></li>
        </ol>
      </main>
    </div>
  );
}
