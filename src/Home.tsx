import { useEffect, useRef, useState } from 'react'
import SplashScreen, { shouldShowSplash } from './SplashScreen'
import Footer from './Footer'
import SiteNavigation from './SiteNavigation'
import Hero from './Hero'
import { FeaturedExperiences } from './Experiences'
import { catalogue } from './experienceCatalogue'
import { tours } from './data'
import { TOUR_CATEGORIES } from './tourCatalogue'

function FeaturedTours() {
  const featured = ['eco', 'cultural', 'south-coast'].flatMap(slug => tours.filter(tour => tour.slug === slug))
  const safari = catalogue.find(item => item.id === 'jeep-safari')
  return <section id="featured" className="home-panel home-tours">
    <div className="home-inner">
      <div className="home-section-heading" data-reveal>
        <div><p className="home-kicker">Curated Sri Lankan journeys</p><h2>Find your journey.</h2></div>
        <p>Discover extraordinary wildlife, explore ancient kingdoms or slow down by the coast. Find an itinerary that feels right for you.</p>
      </div>
      <div className="home-tour-grid">
        {featured.map(tour => <a className="home-tour-card" data-reveal href={'tours/' + tour.slug} key={tour.slug}>
          <img src={tour.slug === 'eco' ? safari?.image ?? tour.image : tour.image} alt="" loading="lazy" />
          <div className="home-tour-copy"><small>{tour.duration}</small><h3>{tour.title}</h3><p>{tour.slug === 'eco' ? 'Explore rainforests, discover village life and look for wild elephants on an Udawalawe safari.' : tour.description}</p><span>View itinerary</span></div>
        </a>)}
      </div>
      <a className="home-button light-outline" href="tours">Browse all tours</a>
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
      <div className="home-interest-grid">
        {TOUR_CATEGORIES.map(category => <a data-reveal href={'tours?category=' + category.id + '#itineraries'} key={category.id}>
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
        <p>Based in Australia, Pearl Tours brings together experienced travel professionals and an established network of tourism partners across Sri Lanka.</p>
        <p>Tell us what you love, how you like to travel and the places you're drawn to. Together, we can shape a holiday around your interests.</p>
        <a className="home-button dark-outline" href="about">Get to know Pearl Tours</a>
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
      <a className="home-button home-primary" href="contact">Start planning my trip</a>
    </div>
  </section>
}

export function useScrollPanels(revealFooter = false) {
  const story = useRef<HTMLElement>(null)
  useEffect(() => {
    const root = story.current
    if (!root) return
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const nav = document.querySelector<HTMLElement>('.home-nav')
    const footer = revealFooter && root.nextElementSibling instanceof HTMLElement
      ? root.nextElementSibling : null
    const page = root.parentElement
    const panels = Array.from(root.querySelectorAll<HTMLElement>(':scope > .hero, :scope > .home-panel'))
    const updatePins = () => {
      const navHeight = nav?.getBoundingClientRect().height ?? 76
      const viewport = window.innerHeight
      root.style.setProperty('--home-nav-height', navHeight + 'px')
      root.style.setProperty('--home-viewport-height', viewport + 'px')
      root.toggleAttribute('data-stacked', !motion.matches)
      // Extend the sticky containing block behind the footer, then offset the
      // footer by the same measured height. This adds no empty scroll space.
      const footerReveal = Boolean(footer && !motion.matches)
      if (footerReveal && footer) page?.style.setProperty('--home-footer-height', footer.offsetHeight + 'px')
      else page?.style.removeProperty('--home-footer-height')
      root.toggleAttribute('data-footer-reveal', footerReveal)
      if (motion.matches) return
      for (const panel of panels) {
        // Once a panel settles, its bottom fills the viewport. Short panels
        // tuck their rounded corners behind the fixed header; tall panels
        // scroll naturally until all their content has been seen.
        const isHero = panel.classList.contains('hero')
        const radius = isHero ? 0 : parseFloat(getComputedStyle(panel).borderTopLeftRadius) || 0
        const ceiling = isHero ? 0 : navHeight - radius
        panel.style.setProperty('--panel-top', Math.min(ceiling, viewport - panel.offsetHeight) + 'px')
      }
    }
    const sizeObserver = new ResizeObserver(updatePins)
    panels.forEach(panel => sizeObserver.observe(panel))
    if (nav) sizeObserver.observe(nav)
    if (footer) sizeObserver.observe(footer)
    window.addEventListener('resize', updatePins)
    motion.addEventListener('change', updatePins)
    updatePins()
    const observer = new IntersectionObserver(entries => {
      if (motion.matches) return
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('has-entered')
          observer.unobserve(entry.target)
        }
      }
    }, { threshold: 0.1 })
    root.querySelectorAll('[data-reveal], #experiences h2, #experiences .activity-card, #experiences .activity-discover').forEach(item => observer.observe(item))
    return () => {
      sizeObserver.disconnect()
      observer.disconnect()
      window.removeEventListener('resize', updatePins)
      motion.removeEventListener('change', updatePins)
      root.removeAttribute('data-stacked')
      root.removeAttribute('data-footer-reveal')
      if (footer) page?.style.removeProperty('--home-footer-height')
    }
  }, [revealFooter])
  return story
}

export default function Home() {
  const story = useScrollPanels(true)
  const [showSplash, setShowSplash] = useState(shouldShowSplash)
  return <>
    <div className="pearl-home" inert={showSplash}>
      <SiteNavigation overlay />
      <main ref={story} className="home-story">
        <Hero />
        <FeaturedTours />
        <Interests />
        <WhyPearl />
        <PlanTrip />
        <div className="home-panel home-experiences home-finale"><FeaturedExperiences /></div>
      </main>
      <Footer />
    </div>
    {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
  </>
}
