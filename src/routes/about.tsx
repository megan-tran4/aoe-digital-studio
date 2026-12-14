import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, Handshake, Users } from "lucide-react";
import { EventCard } from "@/components/event-card";
import { PageBanner } from "@/components/page-banner";
import { SectionTitle } from "@/components/section-title";
import { SiteHeader } from "@/components/site-header";
import { aboutEvents, images } from "@/lib/site-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About | Alpha Omega Epsilon UIUC" },
      { name: "description", content: "Learn about the Theta Chapter's mission, values, history, events, and sisterhood at UIUC." },
      { property: "og:title", content: "About Alpha Omega Epsilon UIUC" },
      { property: "og:description", content: "Friendship, leadership, and professionalism in the Theta Chapter of Alpha Omega Epsilon." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: images.blueBanner },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: images.blueBanner },
    ],
  }),
  component: AboutPage,
});

const values = [
  { title: "FRIENDSHIP", text: "We develop lifelong relationships with our sisters, with shared academic and social experiences and emphasis on scholarship.", icon: Heart },
  { title: "LEADERSHIP", text: "We greatly value the benefits of leadership experience, ensuring that we provide plenty of opportunities for leadership to develop and flourish!", icon: Users },
  { title: "PROFESSIONALISM", text: "Professional development is a priority. We practice it on each other by hosting events of varying levels of professionalism, and provide networking opportunities with alumna, companies, and more.", icon: Handshake },
];

const differentiators = [
  ["Strong Social Bonds And A Welcoming Community", "We prioritize building genuine friendships and creating a fun, inclusive social environment."],
  ["Empowering Professional Development:", "We provide resources and opportunities to help members excel in their careers."],
  ["STEM-Focused With Broad Academic Inclusion", "We are committed to women in STEM's success by pairing them with a mentor in their major or field."],
  ["Active Community Engagement", "We are dedicated to making a positive impact through community service and partnerships."],
  ["Balanced And Approachable Culture", "We blend academic focus with social activities in a relaxed and supportive atmosphere."],
  ["No House = More Resources For You", "We invest in programming and keep dues affordable by not maintaining a house."],
  ["Hazing-Free Environment", "Our new member experience is built on respect, growth, and positive relationships."],
  ["Inclusive And Diverse Sisterhood", "We embrace and celebrate the unique backgrounds and identities of all our members."],
];

const testimonials = [
  ["Besides the iconic big-little reveals, I love any of the events involving coffee or bubble tea and just hanging out.", "Keira Denker"],
  ["My favorite AOE events are the study parties at Brewlab", "Allison Lewis"],
  ["I really liked the crochet workshop! I was pretty new to crochet but I ended up making a whole scarf, it was a great way to connect with people and relieve stress.", "Anna Grigorescu"],
  ["[My favorite aspect of AOE is] our big/little and family system! I love both my big and little and have gotten really close with them", "Allison Lewis"],
  ["I joined A.O.E. because I was looking for a place on campus to be whole-heartedly myself while being surrounded by a loving community of like-minded women - and that's exactly what A.O.E. is! A.O.E. provides such a welcoming environment for friendly, passionate, and creative women in STEM, and I love supporting my sisters just as they support me. :)", "Keira Denker"],
  ["I love meeting recruiters and learning about different job possibilities for the future", "Tanvi Kamat"],
];

function AboutPage() {
  return (
    <div className="secondary-page about-page">
      <SiteHeader tone="teal" />
      <main>
        <PageBanner title="About" />
        <section className="president-section page-section">
          <div>
            <h2>A MESSAGE FROM OUR PRESIDENT</h2>
            <p>We are the Theta Chapter of Alpha Omega Epsilon. Founded in 1999, we strive to continuously uphold our ideas of sisterhood and professionalism. We pride ourselves in being a welcoming environment for women in engineering and technical sciences.</p>
            <p>Alpha Omega Epsilon is both a social and professional sorority that works to foster friendships and develop leadership skills among its members. Over the past 20 years, we have cultivated a fast-growing network of like-minded and hard-working women in STEM.</p>
            <p>Please feel free to take a look at our website to get to know more about our sisters and guiding principles!</p>
            <p>In Friendship, Leadership, and Professionalism,<br /><strong>Zoeya Khan</strong><br />President</p>
          </div>
          <img src={images.president} alt="Zoeya Khan, President of Alpha Omega Epsilon" />
        </section>

        <section className="values-section page-section">
          <SectionTitle prefix="OUR" script="Values" tone="teal" />
          <div className="value-grid">
            {values.map(({ title, text, icon: Icon }) => (
              <article className="value-card" key={title}>
                <Icon aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about-mission page-section">
          <SectionTitle prefix="OUR" script="Mission" tone="teal" />
          <div className="about-mission__card">
            <p>We are a <strong>STEM sorority</strong> composed of female engineering and technical science students dedicated to empowering women in a variety of STEM majors.</p>
            <p>Our organization provides a supportive community that fosters both <strong>social and professional</strong> growth.</p>
            <p>Our foundation is built on the values of <strong>friendship, leadership, and professionalism</strong>, creating a strong and supportive network.</p>
            <p>As a sisterhood, we are deeply committed to promoting diversity and inclusion in all aspects of our organization.</p>
          </div>
        </section>

        <section className="apart-section page-section">
          <div className="apart-banner">
            <img src={images.orangeBanner} alt="Illustrated Alpha Omega Epsilon sisters" />
            <SectionTitle prefix="WHAT SETS US" script="Apart" tone="light" />
          </div>
          <div className="apart-marquee">
            <div className="apart-track">
              {[...differentiators, ...differentiators].map(([title, text], index) => (
                <article className="apart-card" key={`${title}-${index}`}><h3>{title}</h3><p>{text}</p></article>
              ))}
            </div>
          </div>
        </section>

        <section className="spotlight-section page-section">
          <SectionTitle prefix="EVENTS" script="Spotlight" tone="teal" />
          <div className="event-grid">{aboutEvents.map((event) => <EventCard event={event} key={event.title} />)}</div>
          <div className="center-action"><Link className="soft-button soft-button--teal" to="/events">View More</Link></div>
        </section>

        <section className="testimonials-section page-section">
          <SectionTitle prefix="WHAT OUR" script="Sisters Say" tone="teal" />
          <div className="testimonial-grid">
            {testimonials.map(([quote, name], index) => <blockquote key={`${name}-${index}`}><p>{quote}</p><footer>{name}</footer></blockquote>)}
          </div>
        </section>
      </main>
    </div>
  );
}
