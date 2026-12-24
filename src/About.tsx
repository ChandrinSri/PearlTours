/// <reference types="vite/client" />
import Footer from './Footer'
import { useScrollPanels } from './Home'
import SiteNavigation from './SiteNavigation'
import { catalogue } from './experienceCatalogue'

// Set VITE_PEARL_GROUND_TEAM_PHOTO to a public direct image URL when the
// approved team photograph is available (e.g. a Dropbox link with raw=1).
const groundTeamPhoto = import.meta.env.VITE_PEARL_GROUND_TEAM_PHOTO?.trim()
const photo = (id: string) => catalogue.find(item => item.id === id)?.image ?? 'ella.jpg'

const reasons = [
  { title: 'Personalised journeys', description: 'Choose a ready-made itinerary or shape the route around your interests, your travel dates and the pace you enjoy.', image: photo('cloud-forest-trekking'), alt: 'Green hills and misty valleys of Sri Lanka' },
  { title: 'Local knowledge', description: 'Our ground teams bring first-hand knowledge of destinations, travel routes and experiences across the island.', image: photo('waterfalls'), alt: 'Waterfalls in Sri Lanka' },
  { title: 'Authentic experiences', description: 'Discover everyday life, local food, culture and wildlife through experiences that bring you closer to Sri Lanka.', image: photo('market-visit-cook'), alt: 'A local food experience in Sri Lanka' },
  { title: 'Travel with confidence', description: 'Plan with us in Australia, knowing that local teams in Sri Lanka can help coordinate your journey on the ground.', image: photo('jeep-safari'), alt: 'Elephants in Sri Lanka' },
]

export default function About() {
  const story = useScrollPanels()

  return <div className="pearl-home pearl-about">
    <SiteNavigation activePage="about" overlay />
    <main ref={story} className="home-story about-panels">
      <section className="hero about-hero">
        <img className="media" src={photo('pidurangala-sunrise')} alt="" fetchPriority="high" onError={event => { if (!event.currentTarget.src.endsWith('/ella.jpg')) event.currentTarget.src = 'ella.jpg' }} />
        <div className="intro home-hero-copy">
          <p className="home-kicker">About Pearl Tours</p>
          <h1>Rooted in Sri Lanka.<br />Connected to Australia.</h1>
          <p>Personalised travel, local knowledge and a genuine connection to the island we love.</p>
          <a className="home-button home-primary" href="#our-story">Discover our story</a>
        </div>
      </section>

      <section id="our-story" className="home-panel about-origin">
        <div className="home-inner about-split">
          <div className="about-copy" data-reveal>
            <p className="home-kicker">Our story</p>
            <h2>Two countries.<br />One connection.</h2>
            <p>Pearl Tours is an Australian-based family travel business with a deep connection to Sri Lanka. We help travellers discover the island through thoughtfully planned holidays, from its ancient cities and tea-covered hills to its wildlife and beautiful coastline.</p>
            <p>We bring together personal communication in Australia and practical knowledge of Sri Lanka's tourism industry. Every journey begins with understanding what you want from your holiday.</p>
            <a className="home-button dark-outline" href="tours.html">Explore our tours</a>
          </div>
          <figure className="about-story-image" data-reveal>
            <img src={photo('galle-fort-walk')} alt="Galle Fort on the Sri Lankan coast" loading="lazy" />
          </figure>
        </div>
      </section>

      <section className="home-panel about-ground" aria-labelledby="ground-heading">
        <div className="home-inner about-split">
          <figure className="about-team-photo" data-reveal>
            {groundTeamPhoto ? <img src={groundTeamPhoto} alt="Pearl Tours' ground team in Sri Lanka" loading="lazy" /> :
              <div className="about-team-placeholder">
                <img src="ella.jpg" alt="" loading="lazy" />
                <div><strong>Our Sri Lankan ground team</strong><small>Team photograph to be added</small></div>
              </div>}
          </figure>
          <div className="about-copy" data-reveal>
            <p className="home-kicker">Our local support</p>
            <h2 id="ground-heading">Local expertise, right where it matters.</h2>
            <p>Behind Pearl Tours is a strong network of experienced ground teams in Sri Lanka, with local knowledge and established connections throughout the tourism industry.</p>
            <p>From arrival to departure, our local support helps coordinate the practical details of your holiday. This includes working with guides, transport providers, accommodation partners and activity organisers, so your journey can be managed on the island.</p>
            <p>When plans need to change, our ground teams are there to help coordinate the next steps.</p>
          </div>
        </div>
      </section>

      <section className="home-panel about-values" aria-labelledby="about-values-heading">
        <div className="home-inner">
          <div className="home-section-heading" data-reveal>
            <div><p className="home-kicker">Why Pearl Tours?</p><h2 id="about-values-heading">Travel the way you want.</h2></div>
            <p>Our approach brings together meaningful experiences, personal service and the people who know Sri Lanka best.</p>
          </div>
          <div className="about-values-grid">
            {reasons.map(reason => <article className="about-value-card" key={reason.title} data-reveal>
              <img src={reason.image} alt={reason.alt} loading="lazy" />
              <div><h3>{reason.title}</h3><p>{reason.description}</p></div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="home-panel about-closing home-plan">
        <div className="home-inner" data-reveal>
          <h2>Let's discover Sri Lanka together.</h2>
          <p>Tell us what inspires you, and let's start planning a journey that feels right for you.</p>
          <div className="about-closing-actions">
            <a className="home-button home-primary" href="contact.html">Plan my trip</a>
            <a className="home-button light-outline" href="experiences.html">Explore experiences</a>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
}
