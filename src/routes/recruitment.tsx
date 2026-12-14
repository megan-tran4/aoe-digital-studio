import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";
import { PageBanner } from "@/components/page-banner";
import { SectionTitle } from "@/components/section-title";
import { SiteHeader } from "@/components/site-header";
import { SocialPost } from "@/components/social-post";
import { images, interestFormUrl } from "@/lib/site-data";

export const Route = createFileRoute("/recruitment")({
  head: () => ({
    meta: [
      { title: "Recruitment | Alpha Omega Epsilon UIUC" },
      { name: "description", content: "Learn about Alpha Omega Epsilon recruitment, interviews, candidacy, bigs, and our hazing-free new member process." },
      { property: "og:title", content: "Recruitment | Alpha Omega Epsilon UIUC" },
      { property: "og:description", content: "Considering joining A.O.E.? Find our interest form and learn about each step of recruitment." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: images.orangeBanner },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: images.orangeBanner },
    ],
  }),
  component: RecruitmentRoute,
});

const steps = [
  ["COME TO RECRUITMENT EVENTS", "Join us for 1 info night event and 1 general event during recruitment season to get an interview!"],
  ["INTERVIEW", "Have laid-back and easygoing conversations with sisters where you can share your story and have fun along the way."],
  ["CANDIDATE INITATION", "A fun and welcoming party to get to know you and celebrate the start of your journey with us."],
  ["MEET YOUR BIG!", "An exciting and unforgettable moment to connect with your mentor, guide, and lifelong sister."],
  ["COMPLETE CANDIDACY", "A milestone to officially recognize your journey and accomplishments with us."],
];

function RecruitmentRoute() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  return pathname === "/recruitment" ? <><RecruitmentPage /><Outlet /></> : <Outlet />;
}

function RecruitmentPage() {
  return (
    <div className="secondary-page recruitment-page">
      <SiteHeader tone="orange" />
      <main>
        <PageBanner title="Recruitment" tone="orange" />
        <section className="recruitment-intro page-section">
          <h2>Considering joining and want to learn more? You're in the right place! We hold one round of recruitment per semester; find out about our process below. Spring 2025 recruitment has started. Click on our interest form! <a href={interestFormUrl} target="_blank" rel="noreferrer">Interest Form</a></h2>
        </section>
        <section className="recruitment-overview page-section">
          <div className="overview-banner">
            <img src={images.orangeBanner} alt="Illustrated women in STEM" />
            <SectionTitle prefix="RECRUITMENT" script="Overview" tone="light" />
          </div>
          <div className="recruitment-steps">
            {steps.map(([title, description], index) => (
              <article className="recruitment-step" key={title}>
                <div><h3>{title}</h3><p>{description}</p></div>
                <footer><strong>{index + 1}</strong><span /></footer>
              </article>
            ))}
          </div>
          <p className="hazing-note">Heads up: WE DO NOT PERFORM ANY SORT OF HAZING AT ANY POINT IN OUR RECRUITMENT PROCESS! We are a sisterhood built on trust, friendship, integrity, and professionalism, and hazing has no place here.</p>
        </section>
        <section className="recruitment-recap page-section">
          <SectionTitle script="Fall 2025" suffix="RECRUITMENT RECAP" tone="orange" />
          <div className="recruitment-social-grid">
            <SocialPost postUrl="https://www.instagram.com/p/DNrUkGP4r-j/" />
            <SocialPost postUrl="https://www.instagram.com/p/DN3XAICYkVF/" />
            <SocialPost postUrl="https://www.instagram.com/p/DOgn67jkdZH/" />
            <SocialPost postUrl="https://www.instagram.com/p/DOZPq4KkRGu/" />
          </div>
        </section>
      </main>
    </div>
  );
}
