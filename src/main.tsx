import Tours from './Tours'
import Experiences from './Experiences'
import Contact from './Contact'
import About from './About'
import { createRoot } from 'react-dom/client'
import Home from './Home'
import TourDetail from './TourDetail'
import { tours } from './data'
import './site.css'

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
