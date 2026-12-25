import type { Tour } from './data'

export default function TourGrid({ tours }: { tours: Tour[] }) {
  return (
    <div className="tour-grid catalogue-trip-grid">{tours.map(tour =>
      <article className="catalogue-trip-card" key={tour.slug}>
        <div className="catalogue-trip-photo">
          <img loading="lazy" src={tour.image} alt="" />
          <span className="catalogue-trip-duration">{tour.duration}</span>
        </div>
        <div className="catalogue-trip-copy">
          <h3>{tour.title}</h3>
          <p>{tour.description}</p>
          <ul className="catalogue-trip-highlights" aria-label="Tour highlights">
            {tour.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}
          </ul>
          <a className="catalogue-trip-link" href={`tours/${tour.slug}.html`} aria-label={`View itinerary for ${tour.title}`}>View itinerary <span aria-hidden="true">→</span></a>
        </div>
      </article>
    )}</div>
  )
}
