import { createFileRoute } from "@tanstack/react-router";
import { ContactCards } from "@/components/contact-section";
import { PageBanner } from "@/components/page-banner";
import { SectionTitle } from "@/components/section-title";
import { SiteHeader } from "@/components/site-header";
import { executives, images } from "@/lib/site-data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Alpha Omega Epsilon UIUC" },
      { name: "description", content: "Contact the Alpha Omega Epsilon Theta Chapter executive board at the University of Illinois Urbana-Champaign." },
      { property: "og:title", content: "Contact Alpha Omega Epsilon UIUC" },
      { property: "og:description", content: "Email, Instagram, address, and executive contacts for A.O.E. Theta Chapter." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: images.roseBanner },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: images.roseBanner },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="secondary-page contact-page">
      <SiteHeader tone="rose" />
      <main>
        <PageBanner title="Contact" tone="rose" />
        <section className="contact-page__cards page-section"><ContactCards tone="rose" /></section>
        <section className="executive-section page-section">
          <SectionTitle script="Executive" suffix="CONTACTS" tone="rose" />
          <div className="executive-grid">
            {executives.map((person) => (
              <article className="executive-card" key={person.name}>
                <img src={person.image} alt={person.name} />
                <h2>{person.name}</h2>
                <p>{person.role}</p>
                <a href={`mailto:${person.email}`}>{person.email}</a>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
