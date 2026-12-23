import { tours, type Tour } from './data'

export default function TourDetail({ tour }: { tour: Tour }) {
  const related = tour.relatedTourIds.flatMap(id => tours.filter(item => item.id === id))
  return <main className="itinerary">
    <a href={'../tours.html?category=' + tour.categoryId}>← {tour.category}</a>
    <h1>{tour.title}</h1><p>{tour.duration}</p><img src={tour.image} alt="" />
    <h2>About this tour</h2><p>{tour.description}</p>
    <h3>Highlights</h3><ul>{tour.highlights.map(item => <li key={item}>{item}</li>)}</ul>
    <h3>Activities</h3><p>{tour.activities}</p>
    <h2>Tour route</h2><p>{tour.route.join(' → ')}</p>
    <h2>Day-by-day itinerary</h2>
    {tour.itinerary.map(day => <section key={day.day}><h3>{day.day}</h3><p>{day.description}</p></section>)}
    <a href={'../contact.html?tour=' + tour.slug}>Enquire about this tour →</a>
    {related.length > 0 && <section><h2>Related tours</h2><ul>{related.map(item =>
      <li key={item.id}><a href={item.slug + '.html'}>{item.title}</a> · {item.duration}</li>
    )}</ul></section>}
  </main>
}
