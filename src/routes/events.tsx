import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, Boxes, ChevronLeft, ChevronRight, CircleDollarSign, CircleHelp, Handshake, HeartHandshake, LibraryBig, MessageCircleMore, Palette, PartyPopper, PersonStanding, Users } from "lucide-react";
import { useMemo, useState } from "react";
import { EventCard } from "@/components/event-card";
import { PageBanner } from "@/components/page-banner";
import { SectionTitle } from "@/components/section-title";
import { SiteHeader } from "@/components/site-header";
import { events, images } from "@/lib/site-data";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Events | Alpha Omega Epsilon UIUC" },
      { name: "description", content: "Explore Alpha Omega Epsilon sisterhood, scholarship, professional, social, and outreach events at UIUC." },
      { property: "og:title", content: "Events | Alpha Omega Epsilon UIUC" },
      { property: "og:description", content: "See what our sisters have been doing and meet the committees behind every A.O.E. event." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: images.roseBanner },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: images.roseBanner },
    ],
  }),
  component: EventsPage,
});

const tags = ["Social", "EOH", "Alum", "Historian", "Scholarship", "Vice President", "Professional", "SIsterhood"];
const committees = [
  ["SOCIAL", "Organize social events, sometimes in collaboration with other STEM organizations on campus", PartyPopper],
  ["PROFESSIONAL", "Fosters professional development by organizing events and creating resources to introduce sisters to industries relating to their majors", Handshake],
  ["SISTERHOOD", "Focus on building positive relationships between sisters", HeartHandshake],
  ["HISTORIAN", "Documents events and puts together a scrapbook to summarize each semester", LibraryBig],
  ["RISK", "Supports students' mental health through stress-reducing events", CircleHelp],
  ["FUNDRAISING", "Raises money to decrease sisters' dues", CircleDollarSign],
  ["DEI", "Makes sure this is a space where everyone can feel safe and comfortable.", Boxes],
  ["EOH", "Creates an exhibit to represent A.O.E. at Engineering Open House", MessageCircleMore],
  ["PHILANTHROPY", "Organizes initiatives to give back to the community", Users],
  ["SCHOLARSHIP", "Supports academic success through hosting events as well as creating and sharing academic resources", BookOpen],
  ["ENGINEERING OUTREACH", "Visits schools to get younger students interested in STEM", PersonStanding],
  ["MERCH", "Designs and distributes our merchandise", Palette],
] as const;

function EventsPage() {
  const [tag, setTag] = useState<string | null>(null);
  const [sort, setSort] = useState("oldest");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const list = events.filter((event) => !tag || event.tag === tag);
    if (sort === "newest") return [...list].sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
    return list;
  }, [tag, sort]);
  const pageCount = Math.max(1, Math.ceil(filtered.length / 6));
  const visible = filtered.slice((page - 1) * 6, page * 6);

  return (
    <div className="secondary-page events-page">
      <SiteHeader tone="rose" />
      <main>
        <PageBanner title="Events" tone="rose" />
        <section className="events-browser page-section">
          <div className="event-controls">
            <div className="event-tags" aria-label="Filter events by committee">
              {tags.map((item) => <button type="button" key={item} aria-pressed={tag === item} className={tag === item ? "is-active" : ""} onClick={() => { setTag(tag === item ? null : item); setPage(1); }}>{item}</button>)}
            </div>
            <label className="sort-control">Sort
              <select value={sort} onChange={(event) => { setSort(event.target.value); setPage(1); }} aria-label="Sort events">
                <option value="oldest">Oldest</option>
                <option value="newest">Newest</option>
              </select>
            </label>
          </div>
          <div className="event-grid events-browser__grid">
            {visible.map((event) => <EventCard event={event} key={event.title} />)}
          </div>
          {visible.length === 0 && <p className="empty-events">No events match this filter.</p>}
          <div className="pagination">
            <p>Page {page} / {pageCount}</p>
            <div>
              <button type="button" aria-label="Previous event page" disabled={page === 1} onClick={() => setPage((value) => Math.max(1, value - 1))}><ChevronLeft /></button>
              <button type="button" aria-label="Next event page" disabled={page === pageCount} onClick={() => setPage((value) => Math.min(pageCount, value + 1))}><ChevronRight /></button>
            </div>
          </div>
        </section>

        <section className="committees-section">
          <SectionTitle prefix="EVENT" script="Committees" tone="light" />
          <div className="committee-grid">
            {committees.map(([title, description, Icon]) => (
              <article className="committee-card" key={title}><Icon aria-hidden="true" /><div><h3>{title}</h3><p>{description}</p></div></article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
