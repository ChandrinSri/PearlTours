import { useEffect, useState } from 'react'
import Footer from './Footer'
import { catalogue } from './experienceCatalogue'

type Experience = typeof catalogue[number]
const featured = ['pidurangala-sunrise', 'jeep-safari', 'market-visit-cook']
const categories = ['All', ...new Set(catalogue.map(item => item.category))]
const experienceUrl = (id: string) => 'experiences.html#' + id

function ExperienceCard({ item }: { item: Experience }) {
  return <article className="activity-card">
    <a className="activity-picture" href={experienceUrl(item.id)}>
      <img loading="lazy" src={item.image} alt={item.title} />
      <span className="activity-category">{item.category}</span>
      <span className="activity-duration">{item.duration}</span>
    </a>
    <div className="activity-copy">
      <h3><a href={experienceUrl(item.id)}>{item.title}</a></h3>
      <ul className="activity-tags">{item.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
      <p>{item.description}</p>
      <a className="activity-discover" href={experienceUrl(item.id)} aria-label={'Discover ' + item.title}>Discover experience</a>
    </div>
  </article>
}

export function FeaturedExperiences() {
  return <section id="experiences">
    <h2>Experiences in Sri Lanka</h2>
    <div className="activity-grid">{featured.flatMap(id => catalogue.filter(item => item.id === id)).map(item =>
      <ExperienceCard key={item.id} item={item} />
    )}</div>
    <a className="activity-discover" href="experiences.html">Explore all experiences</a>
  </section>
}

function ExperienceDetail({ item }: { item: Experience }) {
  const related = catalogue.filter(other => other.category === item.category && other.id !== item.id).slice(0, 3)
  return <main className="tour-detail">
    <div className="detail-hero">
      <img src={item.image} alt="" />
      <div className="detail-heading">
        <nav aria-label="Breadcrumb"><a href="index.html">Home</a> / <a href="experiences.html">Experiences</a> / {item.title}</nav>
        <p>{item.category}</p>
        <h1>{item.title}</h1>
      </div>
    </div>
    <div className="activity-info"><strong>{item.duration}</strong><span>{item.tags.join(' · ')}</span><a href="experiences.html">All experiences</a></div>
    <div className="detail-columns">
      <div>
        <section><h2>About this experience</h2>
          {item.fullDescription.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </section>
        {item.gallery.length > 0 && <section><h2>Photo gallery</h2>
          <div className="activity-gallery">{item.gallery.map((src, index) =>
            <img key={index} loading="lazy" src={src} alt={item.title + ' — photo ' + (index + 1)} />
          )}</div>
        </section>}
        {related.length > 0 && <section><h2>Related experiences</h2>
          <div className="activity-related">{related.map(other =>
            <a href={experienceUrl(other.id)} key={other.id}>
              <img src={other.image} alt="" loading="lazy" /><strong>{other.title}</strong><small>{other.duration}</small>
            </a>
          )}</div>
        </section>}
      </div>
      <aside><section><h2>Plan this experience</h2><p>{item.description}</p>
        <a className="cta" href={'contact.html?experience=' + item.id}>Enquire about this experience</a>
      </section></aside>
    </div>
  </main>
}

export default function Experiences() {
  const [category, setCategory] = useState('All')
  const [id, setId] = useState(() => location.hash.slice(1))
  useEffect(() => {
    const update = () => { setId(location.hash.slice(1)); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  const selected = catalogue.find(item => item.id === id)
  useEffect(() => {
    document.title = (selected?.title ?? 'Sri Lanka Experiences') + ' | Pearl Tours'
  }, [selected])
  const filtered = catalogue.filter(item => category === 'All' || item.category === category)
  return <>
    <header className="about-header"><a href="index.html">Pearl Tours</a>
      <nav aria-label="Main navigation"><a href="tours.html">Our tours</a><a href="experiences.html" aria-current="page">Experiences</a><a href="about.html">About us</a><a href="contact.html">Contact us</a></nav>
    </header>
    {selected ? <ExperienceDetail item={selected} /> : <main className="activity-catalogue">
      <div className="detail-hero">
        <img src="https://images.unsplash.com/photo-1564760055775-d63b17a55c44?auto=format&fit=crop&w=1600&q=80" alt="" />
        <div className="detail-heading"><h1>Experiences in Sri Lanka</h1><p>Discover {catalogue.length} ways to explore the island, from wildlife and adventure to food and culture.</p></div>
      </div>
      <div className="activity-content">
        <div className="activity-filters" role="group" aria-label="Filter experiences">
          {categories.map(name => <button key={name} type="button" aria-pressed={category === name} onClick={() => setCategory(name)}>
            {name} ({name === 'All' ? catalogue.length : catalogue.filter(item => item.category === name).length})
          </button>)}
        </div>
        <p role="status">{filtered.length} experiences{category === 'All' ? '' : ' in ' + category}</p>
        <div className="activity-grid">{filtered.map(item => <ExperienceCard key={item.id} item={item} />)}</div>
      </div>
    </main>}
    <Footer />
  </>
}
