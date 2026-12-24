import { TOUR_CATEGORIES } from './tourCatalogue'
import Footer from './Footer'
import SiteNavigation from './SiteNavigation'
import TourGrid from './TourGrid'
import { tours } from './data'

export default function Tours() {
  const initialCategory = new URLSearchParams(location.search).get('category')
  const selected = TOUR_CATEGORIES.find(item => item.id === initialCategory)
  const matches = tours.filter(tour => tour.categoryId === selected?.id)
  return <>
    <SiteNavigation activePage="tours" />
    <main className="tour-catalogue">
      <div className="catalogue-banner">
        <img src={selected?.heroImage ?? 'ella.jpg'} alt="" />
        <div><h1>{selected?.title ?? 'Sri Lanka tours'}</h1>
          {selected && <p>{selected.longDescription}</p>}
        </div>
      </div>
      <h2>Browse by category</h2>
      <nav className="category-picker" aria-label="Tour categories">
        {TOUR_CATEGORIES.map(item =>
          <a key={item.id} href={'tours.html?category=' + item.id + '#itineraries'}
            aria-current={item === selected ? 'true' : undefined}>
            <img src={item.image} alt="" loading="lazy" />
            <span><strong>{item.title}</strong><small>{item.subTours.length} {item.subTours.length === 1 ? 'itinerary' : 'itineraries'}</small></span>
          </a>
        )}
      </nav>
      <section id="itineraries" className="collection">
        {selected ? <><h2>{selected.title} itineraries</h2><TourGrid tours={matches} /></>
          : <p>Choose a category to see its itineraries.</p>}
      </section>
    </main>
    <Footer />
  </>
}
