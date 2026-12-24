import { tours, type Tour } from './data'
import SiteNavigation from './SiteNavigation'
import Footer from './Footer'

export default function TourDetail({ tour }: { tour: Tour }) {
  const related = tour.relatedTourIds.flatMap(id => tours.filter(item => item.id === id))
  return <>
    <SiteNavigation activePage="tours" basePath="../" />
    <main className="tour-detail">
      <div className="detail-hero">
        <img src={tour.image} alt="" />
        <div className="detail-heading">
          <nav aria-label="Breadcrumb">
            <a href="../index.html">Home</a> / <a href="../tours.html">Tours</a> / <a href={'../tours.html?category=' + tour.categoryId + '#itineraries'}>{tour.category}</a>
          </nav>
          <h1>{tour.title}</h1><p>{tour.duration}</p>
        </div>
      </div>
      <div className="detail-columns">
        <div>
          <section><h2>About this tour</h2><p>{tour.description}</p>
            <h3>Highlights</h3><ul>{tour.highlights.map(item => <li key={item}>{item}</li>)}</ul>
            <h3>Activities</h3><p>{tour.activities}</p>
          </section>
          <section><h2>Tour route</h2>
            <ol className="route-stops">{tour.route.map((stop, index) => <li key={index}>{stop}</li>)}</ol>
          </section>
          <section><h2>Day-by-day itinerary</h2>
            <ol className="trip-days">{tour.itinerary.map(day => <li key={day.day}><h3>{day.day}</h3><p>{day.description}</p></li>)}</ol>
          </section>
        </div>
        <aside>
          <section><h2>Plan this trip</h2><a href={'../contact.html?tour=' + tour.slug}>Enquire about this tour</a></section>
          {related.length > 0 && <section><h2>Related tours</h2><ul>{related.map(item =>
            <li key={item.id}><a href={item.slug + '.html'}>{item.title}</a> · {item.duration}</li>
          )}</ul></section>}
        </aside>
      </div>
    </main>
    <Footer basePath="../" />
  </>
}
