import { useEffect, useLayoutEffect, useRef, useState } from 'react'

type Page = 'tours' | 'experiences' | 'about' | 'contact'

const links: { page: Page; label: string; href: string }[] = [
  { page: 'tours', label: 'Our tours', href: 'tours.html' },
  { page: 'experiences', label: 'Experiences', href: 'experiences.html' },
  { page: 'about', label: 'About us', href: 'about.html' },
  { page: 'contact', label: 'Plan my trip', href: 'contact.html' },
]

export default function SiteNavigation({ activePage, overlay = false, basePath = '' }: {
  activePage?: Page; overlay?: boolean; basePath?: string
}) {
  const header = useRef<HTMLElement>(null)
  const [scrolled, setScrolled] = useState(false)

  useLayoutEffect(() => {
    const element = header.current
    if (!element) return
    const update = () => document.documentElement.style.setProperty('--site-nav-height', element.offsetHeight + 'px')
    update()
    const observer = new ResizeObserver(update)
    observer.observe(element)
    return () => {
      observer.disconnect()
      document.documentElement.style.removeProperty('--site-nav-height')
    }
  }, [])

  useEffect(() => {
    if (!overlay) return
    const update = () => setScrolled(window.scrollY > 40)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [overlay])

  return <header ref={header} className={'site-navigation' + (overlay ? ' home-nav' : ' site-navigation-sticky') + (scrolled ? ' is-scrolled' : '')}>
    <a href={basePath + 'index.html'} aria-label="Pearl Tours home">
      <img className="wordmark" src={basePath + 'pearl.png'} alt="Pearl Tours" />
    </a>
    <nav aria-label="Main navigation">
      {links.map(link => <a key={link.page} href={basePath + link.href}
        aria-current={activePage === link.page ? 'page' : undefined}>{link.label}</a>)}
    </nav>
  </header>
}
