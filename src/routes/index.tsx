import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ContactSection } from "@/components/contact-section";
import { EventCard } from "@/components/event-card";
import { SectionTitle } from "@/components/section-title";
import { SiteHeader } from "@/components/site-header";
import { SocialPost } from "@/components/social-post";
import { faqs, homeEvents, images } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Alpha Omega Epsilon UIUC | Theta Chapter" },
      { name: "description", content: "Meet Alpha Omega Epsilon at UIUC: a social and professional sorority empowering women in STEM." },
      { property: "og:title", content: "Alpha Omega Epsilon UIUC | Theta Chapter" },
      { property: "og:description", content: "We are innovators, women in STEM, and trailblazers. Discover the Theta Chapter sisterhood." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: images.heroPink },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: images.heroPink },
    ],
  }),
  component: HomePage,
});

const slides = [
  { word: "Innovators", image: images.heroPink, color: "pink" },
  { word: "Women in STEM", image: images.heroTeal, color: "teal" },
  { word: "Trailblazers", image: images.heroOrange, color: "orange" },
];

const majors = ["All", "Mechanical Engineering", "Electrical Engineering", "Civil Engineering", "Bioengineering & ILEE", "Computer Science", "Information Science + Data Science", "Bioengineering"];

function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setActive((current) => (current + 1) % slides.length), 4500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className={`home-hero home-hero--${slides[active]!.color}`} aria-label="We are Alpha Omega Epsilon">
      {slides.map((slide, index) => (
        <div className={`home-hero__slide ${active === index ? "is-active" : ""}`} key={slide.word} aria-hidden={active !== index}>
          <img src={slide.image} alt="" aria-hidden="true" />
          <div className="home-hero__copy">
            <p>WE ARE</p>
            <h1 className={slide.word === "Women in STEM" ? "home-hero__long-title" : ""}>{slide.word}</h1>
          </div>
        </div>
      ))}
      <div className="hero-dots" aria-label="Choose hero slide">
        {slides.map((slide, index) => (
          <button key={slide.word} type="button" className={index === active ? "is-active" : ""} aria-label={`Show ${slide.word}`} aria-pressed={index === active} onClick={() => setActive(index)} />
        ))}
      </div>
    </section>
  );
}

function Mission() {
  const photos = [images.missionOne, images.missionTwo, images.missionOne, images.missionTwo, images.missionOne, images.missionTwo];
  return (
    <section className="mission-section">
      <div className="mission-section__top">
        <h2><span>OUR</span><span>Mission</span></h2>
        <div className="mission-section__copy">
          <p>Welcome! We are the UIUC (aka Theta) chapter of Alpha Omega Epsilon.</p>
          <p>We are a <strong className="text-rose">STEM sorority</strong> dedicated to empowering women in a variety of STEM majors.</p>
          <p>Our organization provides a supportive community that fosters both <strong className="text-teal">social and professional</strong> growth.</p>
          <p>Our foundation is built on the values of <strong className="text-orange">friendship, leadership, and professionalism</strong>, creating a strong and supportive network.</p>
          <p>As a sisterhood, we are deeply <strong className="text-rose">committed to promoting diversity and inclusion</strong> in all aspects of our organization.</p>
        </div>
      </div>
      <div className="photo-marquee" aria-label="Photos of our sisters">
        <div className="photo-marquee__track">
          {[...photos, ...photos].map((photo, index) => <img key={`${photo}-${index}`} src={photo} alt="Alpha Omega Epsilon sisters together" />)}
        </div>
      </div>
    </section>
  );
}

function Sisterhood() {
  return (
    <section className="sisterhood-section">
      <div className="sisterhood-banner">
        <img src={images.autumn} alt="An open book in an autumn setting" />
        <h2><span>Live</span><span>THE SISTERHOOD</span></h2>
      </div>
      <div className="event-grid event-grid--home">
        {homeEvents.map((event) => <EventCard event={event} key={event.title} />)}
      </div>
      <div className="center-action"><Link className="soft-button soft-button--rose" to="/events">Learn More</Link></div>
    </section>
  );
}

function JoinSection() {
  return (
    <section className="join-section">
      <div className="join-banner">
        <img src={images.autumn} alt="Autumn sisterhood gathering" />
        <h2><span>Join</span> THE SISTERHOOD</h2>
      </div>
      <SocialPost wide postUrl="https://www.instagram.com/p/DTybEALEd4y/" />
    </section>
  );
}

function Discover() {
  const [major, setMajor] = useState("All");
  return (
    <section className="discover-section">
      <div className="discover-panel">
        <img src={images.discover} alt="Fall leaves on the UIUC campus" />
        <div className="discover-panel__content">
          <h2><span>Discover</span><span>THE SISTERHOOD</span></h2>
          <div className="major-filters" aria-label="Filter sisters by major">
            {majors.map((item) => (
              <button key={item} type="button" className={major === item ? "is-active" : ""} aria-pressed={major === item} onClick={() => setMajor(item)}>{item}</button>
            ))}
          </div>
        </div>
      </div>
      <div className="center-action">
        <Link className="soft-button soft-button--orange" to="/actives" search={{ major }}>Learn More</Link>
      </div>
    </section>
  );
}

function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="faq-section">
      <SectionTitle script="Frequently" suffix="ASKED QUESTIONS" tone="teal" />
      <div className="faq-list">
        {faqs.map((faq, index) => {
          const expanded = open === index;
          return (
            <div className={`faq-item ${expanded ? "is-open" : ""}`} key={faq.question}>
              <h3>
                <button type="button" aria-expanded={expanded} aria-controls={`faq-answer-${index}`} onClick={() => setOpen(expanded ? null : index)}>
                  <span className="faq-plus" aria-hidden="true" />
                  <span>{faq.question}</span>
                </button>
              </h3>
              <div className="faq-answer" id={`faq-answer-${index}`} hidden={!expanded}>
                {index === 0 ? <p>Check out our <Link to="/recruitment">recruitment page</Link> for more info!</p> : <p>{faq.answer}</p>}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <div className="home-page">
      <SiteHeader home />
      <main>
        <Hero />
        <Mission />
        <Sisterhood />
        <JoinSection />
        <Discover />
        <FAQSection />
      </main>
      <ContactSection />
    </div>
  );
}
