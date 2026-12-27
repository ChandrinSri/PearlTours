/// <reference types="vite/client" />
import { TOUR_CATEGORIES } from './tourCatalogue'

import { companyPhone, companyPhoneHref, companyEmail, companyEmailHref, companyAddress, companyWhatsApp, companyWhatsAppHref } from './contactInfo'

const platforms = [
  { name: 'Instagram', mark: 'IG', url: import.meta.env.VITE_PEARL_INSTAGRAM_URL?.trim() },
  { name: 'Facebook', mark: 'FB', url: import.meta.env.VITE_PEARL_FACEBOOK_URL?.trim() },
  { name: 'WhatsApp', mark: 'WA', url: companyWhatsAppHref },
  { name: 'YouTube', mark: 'YT', url: import.meta.env.VITE_PEARL_YOUTUBE_URL?.trim() },
]
const featuredCategories = ['eco', 'beach', 'cultural', 'adventure', 'wellness', 'wedding']
const quickLinks = [
  { title: 'Our tours', href: 'tours.html' },
  { title: 'Experiences', href: 'experiences.html' },
  { title: 'About us', href: 'about.html' },
  { title: 'Why Pearl Tours?', href: 'index.html#why-pearl' },
  { title: 'Contact us', href: 'contact.html' },
]

function validLink(value?: string) {
  if (!value) return undefined
  try {
    const url = new URL(value)
    return url.protocol === 'https:' ? url.href : undefined
  } catch {
    return undefined
  }
}

export default function Footer({ basePath = '' }: { basePath?: string } = {}) {
  return <footer className="site-footer" id="site-footer">
    <div className="footer-inner">
      <div className="footer-top">
        <div className="footer-invitation">
          <h2>Let Sri Lanka surprise you.</h2>
          <p>Start planning an island journey that's truly yours.</p>
        </div>
        <a className="footer-plan" href={basePath + 'contact.html'}>Plan my trip <span aria-hidden="true">→</span></a>
      </div>

      <div className="footer-grid">
        <div className="footer-brand">
          <a className="footer-logo-link" href={basePath + 'index.html'} aria-label="Pearl Tours home">
            <img className="footer-logo" src={basePath + 'pearl.png'} alt="Pearl Tours" loading="lazy" />
          </a>
          <p>Personalised Sri Lankan holidays, planned with care in Australia and supported by experienced local teams on the island.</p>
          <h3>Follow us</h3>
          <ul className="footer-socials" aria-label="Social platforms">
            {platforms.map(platform => {
              const url = validLink(platform.url)
              return <li key={platform.name}>{url
                ? <a href={url} target="_blank" rel="noopener noreferrer" aria-label={platform.name}><span aria-hidden="true">{platform.mark}</span><span>{platform.name}</span></a>
                : <span className="footer-social-placeholder"><span aria-hidden="true">{platform.mark}</span><span>{platform.name}<small>Coming soon</small></span></span>}
              </li>
            })}
          </ul>
        </div>

        <nav aria-label="Tour categories" className="footer-links">
          <h3>Discover Sri Lanka</h3>
          <ul>{featuredCategories.map(id => {
            const category = TOUR_CATEGORIES.find(item => item.id === id)
            return category && <li key={id}><a href={basePath + 'tours.html?category=' + id + '#itineraries'}>{category.title}</a></li>
          })}</ul>
          <a className="footer-all-tours" href={basePath + 'tours.html'}>View all tours <span aria-hidden="true">→</span></a>
        </nav>

        <nav aria-label="Quick links" className="footer-links">
          <h3>Quick links</h3>
          <ul>{quickLinks.map(link => <li key={link.href}><a href={basePath + link.href}>{link.title}</a></li>)}</ul>
        </nav>

        <div className="footer-contact">
          <h3>Get in touch</h3>
          <dl>
            <div><dt>Phone</dt><dd><a href={companyPhoneHref}>{companyPhone}</a></dd></div>
            <div><dt>WhatsApp</dt><dd><a href={companyWhatsAppHref} target="_blank" rel="noopener noreferrer">{companyWhatsApp}</a></dd></div>
            <div><dt>Email</dt><dd><a href={companyEmailHref}>{companyEmail}</a></dd></div>
            <div><dt>Location</dt><dd>{companyAddress}</dd></div>
          </dl>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Pearl Tours. All rights reserved.</p>
        <div className="footer-policies" aria-label="Policies">
          <span>Privacy policy <small>Coming soon</small></span>
          <span>Terms &amp; conditions <small>Coming soon</small></span>
        </div>
      </div>
    </div>
  </footer>
}
