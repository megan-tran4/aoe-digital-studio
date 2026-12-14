import type { EventItem } from "@/lib/site-data";

export function EventCard({ event }: { event: EventItem }) {
  return (
    <article className="event-card">
      <div className="event-card__image-wrap">
        <span className="event-card__tag">{event.tag}</span>
        <img className="event-card__image" src={event.image} alt={event.title} />
      </div>
      <h3>{event.title}</h3>
      <time>{event.date}</time>
      <p>{event.description}</p>
    </article>
  );
}
