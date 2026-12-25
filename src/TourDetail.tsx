import { useEffect, useRef } from 'react'
import { tours, type Tour } from './data'
import SiteNavigation from './SiteNavigation'
import Footer from './Footer'

export default function TourDetail({ tour }: { tour: Tour }) {
  const related = tour.relatedTourIds.flatMap(id => tours.filter(item => item.id === id))
  const detail = useRef<HTMLElement>(null)
  const enquiryHref = '../contact.html?tour=' + encodeURIComponent(tour.slug)
  const categoryHref = '../tours.html?category=' + encodeURIComponent(tour.categoryId) + '#itineraries'

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('tour-detail-entered')
          observer.unobserve(entry.target)
        }
      }
    }, { threshold: 0.08 })
    detail.current?.querySelectorAll('[data-tour-reveal]').forEach(element => observer.observe(element))
    return () => observer.disconnect()
  }, [tour.id])

  return <>
    <SiteNavigation activePage="tours" basePath="../" />
    <main className="tour-detail" ref={detail}>
      <div className="tour-journey-hero">
        <img src={tour.image} alt="" fetchPriority="high" />
        <div className="tour-journey-heading">
          <nav aria-label="Breadcrumb">
            <a href="../index.html">Home</a><span aria-hidden="true">/</span>
            <a href="../tours.html">Our tours</a><span aria-hidden="true">/</span>
            <a href={categoryHref}>{tour.category}</a>
          </nav>
          <h1>{tour.title}</h1>
          <p>{tour.duration}</p>
        </div>
      </div>
      <div className="tour-journey-summary">
        <div className="tour-journey-summary-inner">
          <div className="tour-summary-fact"><small>Duration</small><strong>{tour.duration}</strong></div>
          <div className="tour-summary-fact tour-summary-route"><small>Journey at a glance</small><span>{tour.route.join(' → ')}</span></div>
          <a className="tour-enquire-button" href={enquiryHref}>Plan this trip <span aria-hidden="true">→</span></a>
        </div>
      </div>
      <div className="tour-journey-layout">
        <div className="tour-journey-main">
          <nav className="tour-section-links" aria-label="Tour information">
            <a href="#tour-overview">Overview</a>
            <a href="#tour-route">Route</a>
            <a href="#tour-itinerary">Itinerary</a>
          </nav>
          <section className="tour-journey-card" id="tour-overview" data-tour-reveal>
            <h2>About this tour</h2>
            <p className="tour-introduction">{tour.description}</p>
            <h3>Highlights</h3>
            <ul className="tour-highlight-list">{tour.highlights.map(item => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul>
            <h3>What we'll do</h3>
            <p>{tour.activities}</p>
          </section>
          <section className="tour-journey-card" id="tour-route" data-tour-reveal>
            <h2>Your route</h2>
            <ol className="tour-route-list">{tour.route.map((stop, index) => <li key={index}><span className="tour-route-number" aria-hidden="true">{index + 1}</span><span>{stop}</span>{index < tour.route.length - 1 && <span className="tour-route-arrow" aria-hidden="true">→</span>}</li>)}</ol>
          </section>
          <section className="tour-journey-card" id="tour-itinerary">
            <div className="tour-itinerary-title"><h2>Day-by-day itinerary</h2><span>{tour.duration}</span></div>
            <ol className="tour-day-list">{tour.itinerary.map((day, index) => <li key={day.day} data-tour-reveal>
              <div className="tour-day-marker" aria-hidden="true">{String(index + 1).padStart(2, '0')}</div>
              <div className="tour-day-copy"><h3>{day.day}</h3><p>{day.description}</p></div>
            </li>)}</ol>
          </section>
        </div>
        <aside className="tour-journey-sidebar">
          <section className="tour-plan-card">
            <img src={tour.image} alt="" loading="lazy" />
            <div className="tour-plan-copy">
              <h2>Make this journey yours.</h2>
              <p>Tell us your travel dates, preferences and the experiences you'd like to include.</p>
              <a className="tour-enquire-button" href={enquiryHref}>Enquire about this tour <span aria-hidden="true">→</span></a>
              <small>{tour.title} will be preselected in your enquiry.</small>
            </div>
          </section>
          {related.length > 0 && <section className="tour-journey-card tour-related-card">
            <h2>Related tours</h2>
            <ul>{related.map(item => <li key={item.id}><a href={item.slug + '.html'}>
              <img src={item.image} alt="" loading="lazy" />
              <span><strong>{item.title}</strong><small>{item.duration}</small></span><span aria-hidden="true">→</span>
            </a></li>)}</ul>
          </section>}
          <a className="tour-back-link" href={categoryHref}>← Explore {tour.category}</a>
        </aside>
      </div>
    </main>
    <Footer basePath="../" />
  </>
}
