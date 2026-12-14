import { Instagram, Mail, MapPin } from "lucide-react";
import { instagramUrl } from "@/lib/site-data";
import { SectionTitle } from "./section-title";

export function ContactCards({ tone = "teal" }: { tone?: "rose" | "teal" }) {
  return (
    <div className={`contact-cards contact-cards--${tone}`}>
      <a className="contact-card" href="mailto:aoethetaexec@gmail.com">
        <Mail aria-hidden="true" />
        <span><strong>EMAIL</strong><span>aoethetaexec@gmail.com</span></span>
      </a>
      <a className="contact-card" href={instagramUrl} target="_blank" rel="noreferrer">
        <Instagram aria-hidden="true" />
        <span><strong>INSTAGRAM</strong><span>@aoe_theta</span></span>
      </a>
      <a className="contact-card" href="https://www.google.com/maps/search/?api=1&query=1308+W.+Green+Street+Urbana,+IL+61801" target="_blank" rel="noreferrer">
        <MapPin aria-hidden="true" />
        <span><strong>ADDRESS</strong><span>1308 W. Green Street Urbana, IL 61801</span></span>
      </a>
    </div>
  );
}

export function ContactSection() {
  return (
    <footer className="contact-section">
      <SectionTitle script="Contact" suffix="US" tone="teal" />
      <ContactCards />
    </footer>
  );
}
