import { images } from "@/lib/site-data";

export function PageBanner({ title, tone = "blue", small = false }: { title: string; tone?: "blue" | "rose" | "orange"; small?: boolean }) {
  const image = tone === "rose" ? images.roseBanner : tone === "orange" ? images.orangeBanner : images.blueBanner;
  return (
    <section className={`page-banner page-banner--${tone} ${small ? "page-banner--small" : ""}`}>
      <img src={image} alt="" aria-hidden="true" />
      <h1>{title}</h1>
    </section>
  );
}
