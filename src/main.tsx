import Tours from './Tours'
import Experiences from './Experiences'
import Contact from './Contact'
import About from './About'
import { createRoot } from 'react-dom/client'
import Home from './Home'
import TourDetail from './TourDetail'
import { tours } from './data'
import './site.css'

// Cross-document view transitions are native where supported. In older
// browsers, fade in only when arriving from another Pearl page.
if (!('onpageswap' in window && 'onpagereveal' in window) && document.referrer) {
  const previous = new URL(document.referrer)
  if (previous.origin === location.origin && previous.pathname !== location.pathname) {
    document.documentElement.classList.add('pearl-page-fallback')
  }
}

// Accept both canonical clean paths and legacy HTML URLs.
const path = location.pathname.replace(/\/+$/, '').replace(/\.html$/, '')
const tour = tours.find(item => path.endsWith(`/tours/${item.slug}`))
const pages: Record<string, React.ReactNode> = {
  'about': <About />,
  'contact': <Contact />,
  'tours': <Tours />,
  'experiences': <Experiences />,
}
const page = pages[path.split('/').pop() ?? ''] ?? <Home />
createRoot(document.getElementById('root')!).render(tour ? <TourDetail tour={tour} /> : page)
