import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { TOUR_CATEGORIES } from './tourCatalogue'
import Footer from './Footer'
import SiteNavigation from './SiteNavigation'
import TourGrid from './TourGrid'
import { tours } from './data'

export default function Tours() {
  const getCategory = () => new URLSearchParams(location.search).get('category')
  const [category, setCategory] = useState(getCategory)
  const [scrollRequest, setScrollRequest] = useState(0)
  const itineraries = useRef<HTMLElement>(null)
  const selected = TOUR_CATEGORIES.find(item => item.id === category)

  useEffect(() => {
    const restoreCategory = () => {
      setCategory(getCategory())
      setScrollRequest(request => request + 1)
    }
    window.addEventListener('popstate', restoreCategory)
    return () => window.removeEventListener('popstate', restoreCategory)
  }, [])

  useEffect(() => {
    if (!selected || location.hash !== '#itineraries') return
    // Wait until React has rendered the chosen itineraries and the sticky
    // navigation has measured its height before scrolling into view.
    const frame = requestAnimationFrame(() => {
      const section = itineraries.current
      if (!section) return
      const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
      section.focus({ preventScroll: true })
      section.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth', block: 'start' })
    })
    return () => cancelAnimationFrame(frame)
  }, [selected, scrollRequest])

  function chooseCategory(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    const url = new URL(event.currentTarget.href)
    if (url.href !== location.href) history.pushState(null, '', url.href)
    setCategory(id)
    setScrollRequest(request => request + 1)
  }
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
            onClick={event => chooseCategory(event, item.id)}
            aria-current={item === selected ? 'true' : undefined}>
            <img src={item.image} alt="" loading="lazy" />
            <span><strong>{item.title}</strong><small>{item.subTours.length} {item.subTours.length === 1 ? 'itinerary' : 'itineraries'}</small></span>
          </a>
        )}
      </nav>
      <section ref={itineraries} id="itineraries" className="collection" tabIndex={-1}>
        {selected ? <><h2>{selected.title} itineraries</h2><TourGrid tours={matches} /></>
          : <p>Choose a category to see its itineraries.</p>}
      </section>
    </main>
    <Footer />
  </>
}
