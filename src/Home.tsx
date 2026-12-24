import { useEffect, useRef, useState } from 'react'
import Footer from './Footer'
import Hero from './Hero'
import { FeaturedExperiences } from './Experiences'
import { catalogue } from './experienceCatalogue'
import { tours } from './data'
import { TOUR_CATEGORIES } from './tourCatalogue'

function HomeNavigation() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  return <header className={'home-nav' + (scrolled ? ' is-scrolled' : '')}>
    <a href="index.html" aria-label="Pearl Tours home"><img className="wordmark" src="pearl.png" alt="Pearl Tours" /></a>
    <nav aria-label="Main navigation">
      <a href="tours.html">Our tours</a><a href="experiences.html">Experiences</a><a href="about.html">About us</a>
      <a className="nav-plan" href="contact.html">Plan my trip</a>
    </nav>
  </header>
}

function FeaturedTours() {
  const featured = ['natures-treasures', 'eco', 'south-coast'].flatMap(slug => tours.filter(tour => tour.slug === slug))
  return <section id="featured" className="home-panel home-tours">
    <div className="home-inner">
      <div className="home-section-heading" data-reveal>
        <div><p className="home-kicker">Curated Sri Lankan journeys</p><h2>Find your journey.</h2></div>
        <p>Take the scenic route, discover extraordinary wildlife or slow down by the coast. Find an itinerary that feels right for you.</p>
      </div>
      <div className="home-tour-grid" data-reveal>
        {featured.map(tour => <a className="home-tour-card" href={'tours/' + tour.slug + '.html'} key={tour.slug}>
          <img src={tour.image} alt="" loading="lazy" />
          <div className="home-tour-copy"><small>{tour.duration}</small><h3>{tour.title}</h3><p>{tour.description}</p><span>View itinerary</span></div>
        </a>)}
      </div>
      <a className="home-button light-outline" href="tours.html">Browse all tours</a>
    </div>
  </section>
}

function Interests() {
  return <section id="tours" className="home-panel home-interests">
    <div className="home-inner">
      <div className="home-section-heading" data-reveal>
        <div><p className="home-kicker">Explore by interest</p><h2>What calls you to Sri Lanka?</h2></div>
        <p>From ancient cities to quiet escapes, explore our collection by the kind of holiday you have in mind.</p>
      </div>
      <div className="home-interest-grid" data-reveal>
        {TOUR_CATEGORIES.map(category => <a href={'tours.html?category=' + category.id + '#itineraries'} key={category.id}>
          <img loading="lazy" src={category.image} alt="" /><span><strong>{category.title}</strong><small>{category.subTours.length} {category.subTours.length === 1 ? 'itinerary' : 'itineraries'}</small></span>
        </a>)}
      </div>
    </div>
  </section>
}

function WhyPearl() {
  const village = catalogue.find(item => item.id === 'rural-village-life')
  return <section className="home-panel home-why" aria-labelledby="why-pearl">
    <div className="home-inner home-why-inner">
      <div className="home-why-image" data-reveal><img src={village?.image ?? 'ella.jpg'} alt="Rural village life in Sri Lanka" loading="lazy" /></div>
      <div className="home-why-copy" data-reveal>
        <p className="home-kicker">From Australia to the island</p>
        <h2 id="why-pearl">A journey with a personal touch.</h2>
        <p>We are a family travel business based in Australia, working with our travel partners at Tremendous Lanka to help you explore Sri Lanka.</p>
        <p>Tell us what you love, how you like to travel and the places you're drawn to. Together, we can shape a holiday around your interests.</p>
        <a className="home-button dark-outline" href="about.html">Get to know Pearl Tours</a>
      </div>
    </div>
  </section>
}

function PlanTrip() {
  return <section className="home-panel home-plan">
    <div className="home-inner" data-reveal>
      <p className="home-kicker">Your next holiday</p>
      <h2>Let's plan your Sri Lankan adventure.</h2>
      <div className="home-plan-steps">
        <div><h3>Find inspiration</h3><p>Browse our tours and memorable experiences.</p></div>
        <div><h3>Make it yours</h3><p>Tell us your travel dates, interests and the pace you enjoy.</p></div>
        <div><h3>Talk to us</h3><p>We'll discuss your plans and options for your journey.</p></div>
      </div>
      <a className="home-button home-primary" href="contact.html">Start planning my trip</a>
    </div>
  </section>
}

export default function Home() {
  const story = useRef<HTMLElement>(null)
  useEffect(() => {
    const root = story.current
    if (!root || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const panels = Array.from(root.querySelectorAll<HTMLElement>('.home-panel'))
    const updatePins = () => {
      const navHeight = document.querySelector('.home-nav')?.getBoundingClientRect().height ?? 76
      for (const panel of panels) {
        // Taller panels scroll to their bottom before the next panel covers them.
        panel.style.setProperty('--panel-top', Math.min(navHeight, window.innerHeight - panel.offsetHeight) + 'px')
      }
    }
    const sizeObserver = new ResizeObserver(updatePins)
    panels.forEach(panel => sizeObserver.observe(panel))
    window.addEventListener('resize', updatePins)
    updatePins()
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('has-entered')
          observer.unobserve(entry.target)
        }
      }
    }, { threshold: 0.12 })
    root.querySelectorAll('[data-reveal], #experiences').forEach(item => observer.observe(item))
    return () => {
      sizeObserver.disconnect()
      observer.disconnect()
      window.removeEventListener('resize', updatePins)
    }
  }, [])
  return <div className="pearl-home">
    <HomeNavigation />
    <main ref={story} className="home-story">
      <Hero />
      <FeaturedTours />
      <Interests />
      <WhyPearl />
      <div className="home-panel home-experiences"><FeaturedExperiences /></div>
      <PlanTrip />
    </main>
    <Footer />
  </div>
}
