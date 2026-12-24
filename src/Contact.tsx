/// <reference types="vite/client" />
import { useEffect, useId, useLayoutEffect, useRef, useState, type FormEvent, type KeyboardEvent, type CSSProperties } from 'react'
import Footer from './Footer'
import { tours } from './data'
import { catalogue } from './experienceCatalogue'

const inbox = import.meta.env.VITE_PEARL_ENQUIRY_EMAIL?.trim()
const experienceCategories = [...new Set(catalogue.map(item => item.category))]
const accommodationOptions = [
  'No preference yet', 'Comfortable hotels', 'Boutique hotels & guesthouses',
  'Premium hotels & resorts', 'A mix of accommodation',
]

type DropdownOption = { value: string; label: string; detail?: string }

function TripDropdown({ label, name, options, value, onChange }: {
  label: string; name: string; options: DropdownOption[]; value: string; onChange: (value: string) => void
}) {
  const id = useId()
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const search = useRef({ text: '', time: 0 })
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const [placement, setPlacement] = useState({ above: false, height: 280 })
  const selected = Math.max(0, options.findIndex(option => option.value === value))

  function show(index = selected) {
    const rect = trigger.current?.getBoundingClientRect()
    const navBottom = document.querySelector('.contact-navigation')?.getBoundingClientRect().bottom ?? 0
    if (rect) {
      const below = window.innerHeight - rect.bottom - 12
      const above = rect.top - Math.max(0, navBottom) - 12
      const useAbove = below < 240 && above > below
      setPlacement({ above: useAbove, height: Math.max(92, Math.min(320, useAbove ? above : below)) })
    }
    setActive(index)
    search.current = { text: '', time: 0 }
    setOpen(true)
  }

  function choose(index: number) {
    onChange(options[index].value)
    setOpen(false)
    trigger.current?.focus({ preventScroll: true })
  }

  useEffect(() => {
    if (!open) return
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    const close = () => setOpen(false)
    document.addEventListener('pointerdown', outside)
    window.addEventListener('resize', close)
    return () => {
      document.removeEventListener('pointerdown', outside)
      window.removeEventListener('resize', close)
    }
  }, [open])

  useLayoutEffect(() => {
    if (!open || !list.current) return
    const option = list.current.children[active] as HTMLElement | undefined
    if (!option) return
    const menu = list.current
    const top = option.offsetTop
    const bottom = top + option.offsetHeight
    if (top < menu.scrollTop) menu.scrollTop = top
    else if (bottom > menu.scrollTop + menu.clientHeight) menu.scrollTop = bottom - menu.clientHeight
  }, [open, active])

  function keyboard(event: KeyboardEvent<HTMLButtonElement>) {
    const { key } = event
    if (key === 'Tab') { setOpen(false); return }
    if (key === 'Escape' && open) { event.preventDefault(); setOpen(false); return }
    if (key === 'ArrowDown' || key === 'ArrowUp' || key === 'Home' || key === 'End') {
      event.preventDefault()
      const index = key === 'Home' ? 0 : key === 'End' ? options.length - 1 :
        Math.max(0, Math.min(options.length - 1, (open ? active : selected) + (key === 'ArrowDown' ? 1 : -1)))
      if (open) setActive(index)
      else show(index)
    } else if (key === 'Enter' || key === ' ') {
      event.preventDefault()
      if (open) choose(active)
      else show()
    } else if (key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault()
      const now = Date.now()
      const query = (now - search.current.time < 650 ? search.current.text : '') + key.toLowerCase()
      const match = options.findIndex(option => option.label.toLowerCase().startsWith(query))
      if (!open) show(match >= 0 ? match : selected)
      else if (match >= 0) setActive(match)
      search.current = { text: query, time: now }
    }
  }

  return <div className="trip-dropdown-field" ref={root}>
    <label id={id + '-label'} htmlFor={id}>{label}</label>
    <input type="hidden" name={name} value={value} />
    <div className="trip-dropdown" style={{ '--menu-height': placement.height + 'px' } as CSSProperties}>
      <button type="button" id={id} ref={trigger} className="trip-dropdown-trigger" role="combobox"
        aria-labelledby={id + '-label ' + id + '-value'} aria-expanded={open} aria-haspopup="listbox"
        aria-controls={open ? id + '-list' : undefined} aria-activedescendant={open ? id + '-option-' + active : undefined}
        onClick={() => open ? setOpen(false) : show()} onKeyDown={keyboard} onBlur={() => setOpen(false)}>
        <span id={id + '-value'}>{options[selected].label}{options[selected].detail && <small>{options[selected].detail}</small>}</span>
        <span className="trip-dropdown-chevron" aria-hidden="true" />
      </button>
      {open && <ul id={id + '-list'} ref={list} role="listbox" aria-labelledby={id + '-label'}
        className={'trip-dropdown-menu' + (placement.above ? ' opens-up' : '')}>
        {options.map((option, index) => <li key={option.value} role="option" id={id + '-option-' + index}
          aria-selected={index === selected} className={index === active ? 'is-active' : undefined}
          onPointerMove={event => { if (event.pointerType === 'mouse') setActive(index) }}
          onMouseDown={event => event.preventDefault()} onClick={() => choose(index)}>
          <span>{option.label}{option.detail && <small>{option.detail}</small>}</span>
          {index === selected && <span className="trip-dropdown-tick" aria-hidden="true">✓</span>}
        </li>)}
      </ul>}
    </div>
  </div>
}

const tourOptions = [
  { value: '', label: 'Help me plan a custom trip' },
  ...tours.map(tour => ({ value: tour.slug, label: tour.title, detail: tour.duration })),
]
const dateOptions = ['Flexible dates', 'Fixed dates', 'Dates not decided'].map(value => ({ value, label: value }))
const stayOptions = accommodationOptions.map(value => ({ value, label: value }))

type Enquiry = {
  subject: string
  rows: { label: string; value: string }[]
  body: string
}

function localToday() {
  const now = new Date()
  return [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-')
}

function formatDate(value: string) {
  if (!value) return 'Not decided'
  const [year, month, day] = value.split('-').map(Number)
  return new Intl.DateTimeFormat('en-AU', { dateStyle: 'long' }).format(new Date(year, month - 1, day))
}

export default function Contact() {
  const params = new URLSearchParams(location.search)
  const initialTour = tours.find(tour => tour.slug === params.get('tour'))
  const initialExperience = catalogue.find(item => item.id === params.get('experience'))
  const [tourSlug, setTourSlug] = useState(initialTour?.slug ?? '')
  const [selectedExperiences, setSelectedExperiences] = useState<string[]>(initialExperience ? [initialExperience.id] : [])
  const [previewKind, setPreviewKind] = useState<'tour' | 'experience'>(initialTour ? 'tour' : 'experience')
  const [search, setSearch] = useState('')
  const [datePreference, setDatePreference] = useState('Flexible dates')
  const [accommodation, setAccommodation] = useState(accommodationOptions[0])
  const [arrival, setArrival] = useState('')
  const [departure, setDeparture] = useState('')
  const [review, setReview] = useState<Enquiry | null>(null)
  const [copyStatus, setCopyStatus] = useState('')
  const page = useRef<HTMLDivElement>(null)
  const navigation = useRef<HTMLElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const reviewHeading = useRef<HTMLHeadingElement>(null)
  const copyFallback = useRef<HTMLTextAreaElement>(null)
  const edited = useRef(false)
  const currentTour = tours.find(tour => tour.slug === tourSlug)
  // Selection order is intentional: show the most recently added experience,
  // not the first item in catalogue order. Changing the tour restores its preview.
  const currentExperience = catalogue.find(item => item.id === selectedExperiences[selectedExperiences.length - 1])
  const previewTour = currentTour && (previewKind === 'tour' || !currentExperience) ? currentTour : undefined
  const previewExperience = previewTour ? undefined : currentExperience
  const today = localToday()
  const dateUndecided = datePreference === 'Dates not decided'
  const exactDates = datePreference === 'Fixed dates'
  const matching = catalogue.filter(item => (item.title + ' ' + item.category).toLowerCase().includes(search.trim().toLowerCase()))

  useLayoutEffect(() => {
    const header = navigation.current
    if (!header) return
    const update = () => page.current?.style.setProperty('--contact-nav-height', header.offsetHeight + 'px')
    update()
    const observer = new ResizeObserver(update)
    observer.observe(header)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (review) {
      reviewHeading.current?.focus()
      reviewHeading.current?.scrollIntoView({ block: 'start' })
    } else if (edited.current) {
      heading.current?.focus()
      heading.current?.scrollIntoView({ block: 'start' })
    }
  }, [review])

  function toggleExperience(id: string) {
    if (!selectedExperiences.includes(id)) setPreviewKind('experience')
    setSelectedExperiences(previous => previous.includes(id) ? previous.filter(value => value !== id) : [...previous, id])
  }

  function reviewEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const value = (key: string) => String(fields.get(key) ?? '').trim()
    const experiences = catalogue.filter(item => selectedExperiences.includes(item.id))
    const rows = [
      { label: 'Tour', value: currentTour?.title ?? 'Help me plan a custom trip' },
      { label: 'Experiences', value: experiences.map(item => item.title).join('; ') || 'Open to suggestions' },
      { label: 'Travel dates', value: datePreference },
      ...(!dateUndecided ? [
        { label: 'Arrival in Sri Lanka', value: formatDate(arrival) },
        { label: 'Departure from Sri Lanka', value: formatDate(departure) },
      ] : []),
      { label: 'Adults', value: value('adults') },
      { label: 'Children', value: value('children') },
      { label: 'Accommodation', value: value('accommodation') },
      { label: 'Name', value: value('name') },
      { label: 'Email', value: value('email') },
      { label: 'Phone', value: value('phone') || 'Not provided' },
      { label: 'Country of residence', value: value('country') || 'Not provided' },
      { label: 'Special requirements', value: value('requirements') || 'None provided' },
    ]
    const subject = 'Pearl Tours enquiry: ' + (currentTour?.title ?? experiences[0]?.title ?? 'Sri Lanka holiday')
    setCopyStatus('')
    setReview({ subject, rows, body: 'Hello Pearl Tours,\n\nI would like to enquire about a trip to Sri Lanka.\n\n' + rows.map(row => row.label + ': ' + row.value).join('\n') })
  }

  async function copyEnquiry() {
    if (!review) return
    try {
      await navigator.clipboard.writeText(review.body)
      setCopyStatus('Enquiry copied. It has not been sent.')
    } catch {
      setCopyStatus('Automatic copying is unavailable. Select and copy the enquiry text below.')
      requestAnimationFrame(() => { copyFallback.current?.focus(); copyFallback.current?.select() })
    }
  }

  return <div className="pearl-contact" ref={page}>
    <header className="about-header contact-navigation" ref={navigation}>
      <a href="index.html" aria-label="Pearl Tours home"><img className="wordmark" src="pearl.png" alt="Pearl Tours" /></a>
      <nav aria-label="Main navigation"><a href="tours.html">Our tours</a><a href="experiences.html">Experiences</a><a href="about.html">About us</a><a href="contact.html" className="contact-nav-active" aria-current="page">Plan my trip</a></nav>
    </header>
    <main>
      <section className="contact-hero">
        <div className="contact-hero-inner">
          <h1>Let's plan your journey.</h1>
          <p>Tell us how you would like to explore Sri Lanka. We'll use your preferences to help shape a trip that's right for you.</p>
        </div>
      </section>
      <div className="contact-layout">
        <div className="contact-form-card">
          <form className="enquiry trip-enquiry" onSubmit={reviewEnquiry} hidden={!!review}>
            <h2 ref={heading} tabIndex={-1}>Your travel enquiry</h2>
            <p className="contact-help">Fields marked with * are required.</p>
            <fieldset>
              <legend>Your journey</legend>
              <TripDropdown label="Tour of interest" name="tour" options={tourOptions} value={tourSlug}
                onChange={value => { setTourSlug(value); setPreviewKind('tour') }} />
              <TripDropdown label="Travel dates" name="datePreference" options={dateOptions} value={datePreference} onChange={setDatePreference} />
              {!dateUndecided && <div className="contact-fields">
                <label>Arrival in Sri Lanka{exactDates ? ' *' : ' (optional)'}
                  <input type="date" name="arrival" min={today} value={arrival} required={exactDates} onChange={event => {
                    const next = event.target.value
                    setArrival(next)
                    if (departure && next && departure < next) setDeparture('')
                  }} />
                </label>
                <label>Departure from Sri Lanka{exactDates ? ' *' : ' (optional)'}
                  <input type="date" name="departure" min={arrival || today} value={departure} required={exactDates} onChange={event => setDeparture(event.target.value)} />
                </label>
              </div>}
              <div className="contact-fields">
                <label>Adults *<input name="adults" type="number" min="1" step="1" defaultValue="2" required /></label>
                <label>Children *<input name="children" type="number" min="0" step="1" defaultValue="0" required /></label>
              </div>
              <TripDropdown label="Accommodation preference" name="accommodation" options={stayOptions}
                value={accommodation} onChange={setAccommodation} />
            </fieldset>
            <fieldset>
              <legend>Make it your own</legend>
              <div className="contact-experience-heading">
                <div><h3>Experiences of interest</h3><p className="contact-help">Choose as many as you like, or leave this open to suggestions.</p></div>
                <span className="contact-selection-count" aria-live="polite">{selectedExperiences.length} selected</span>
              </div>
              <label>Search experiences<input type="search" value={search} onChange={event => setSearch(event.target.value)} placeholder="Wildlife, surfing, cooking…" /></label>
              <div className="contact-experience-results" aria-label="Available experiences" tabIndex={0}>
                {experienceCategories.map(category => {
                  const items = matching.filter(item => item.category === category)
                  if (!items.length) return null
                  return <div className="contact-experience-group" key={category}><h4>{category}</h4>
                    {items.map(item => <label className="contact-check" key={item.id}>
                      <input type="checkbox" checked={selectedExperiences.includes(item.id)} onChange={() => toggleExperience(item.id)} />
                      <span>{item.title}<small>{item.duration}</small></span>
                    </label>)}
                  </div>
                })}
                {!matching.length && <p className="contact-help">No matching experiences. Try a different search.</p>}
              </div>
              {selectedExperiences.length > 0 && <div className="contact-chosen">
                {catalogue.filter(item => selectedExperiences.includes(item.id)).map(item => <button type="button" onClick={() => toggleExperience(item.id)} key={item.id} aria-label={'Remove ' + item.title}>{item.title} <span aria-hidden="true">×</span></button>)}
              </div>}
              <label>Special requirements (optional)
                <textarea name="requirements" rows={5} placeholder="Anything we should know about your trip, such as accessibility, dietary needs or special occasions." maxLength={4000} />
              </label>
            </fieldset>
            <fieldset>
              <legend>Your contact details</legend>
              <div className="contact-fields">
                <label>Full name *<input name="name" autoComplete="name" required maxLength={160} pattern=".*\S.*" /></label>
                <label>Email address *<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
                <label>Phone number (optional)<input name="phone" type="tel" autoComplete="tel" placeholder="+61 …" maxLength={60} /></label>
                <label>Country of residence (optional)<input name="country" autoComplete="country-name" maxLength={80} /></label>
              </div>
            </fieldset>
            <div className="contact-form-actions">
              <p className="contact-help">Review your details before sharing them. Nothing is sent at this step.</p>
              <button type="submit" className="home-button home-primary">Review my enquiry <span aria-hidden="true">→</span></button>
            </div>
          </form>
          {review && <section className="contact-review" aria-labelledby="review-heading">
            <h2 id="review-heading" tabIndex={-1} ref={reviewHeading}>Review your enquiry</h2>
            <p>Check your travel preferences and contact details before sharing.</p>
            <dl className="contact-review-list">{review.rows.map(row => <div key={row.label}><dt>{row.label}</dt><dd>{row.value}</dd></div>)}</dl>
            <div className="contact-delivery-note">
              {inbox ? 'Open your email app to review and send the enquiry to Pearl Tours. Opening a draft does not send it.' : 'Online enquiry delivery is not connected yet. You can copy your completed enquiry, but nothing has been sent.'}
            </div>
            <div className="contact-review-actions">
              {inbox && <a className="home-button home-primary" href={'mailto:' + encodeURIComponent(inbox) + '?subject=' + encodeURIComponent(review.subject) + '&body=' + encodeURIComponent(review.body)}>Open email draft</a>}
              <button type="button" className="home-button dark-outline" onClick={copyEnquiry}>Copy enquiry</button>
              <button type="button" className="home-button dark-outline" onClick={() => { edited.current = true; setReview(null); setCopyStatus('') }}>Edit details</button>
            </div>
            <p role="status" className="contact-help">{copyStatus}</p>
            {copyStatus.startsWith('Automatic') && <label>Enquiry text<textarea ref={copyFallback} rows={10} readOnly value={review.body} /></label>}
          </section>}
        </div>
        <aside className="contact-aside">
          <div className="contact-trip-card">
            <img src={previewTour?.image ?? previewExperience?.image ?? 'ella.jpg'} alt="" />
            <div className="contact-trip-copy">
              <p className="home-kicker">Your journey</p>
              <h2 aria-live="polite">{previewTour?.title ?? previewExperience?.title ?? 'Sri Lanka, at your pace.'}</h2>
              <p>{previewTour?.duration ?? previewExperience?.duration ?? 'A personalised itinerary'}</p>
              <a href={previewTour ? 'tours/' + previewTour.slug + '.html' : previewExperience ? 'experiences.html#' + previewExperience.id : 'tours.html'}>{previewTour ? 'View itinerary' : previewExperience ? 'View experience' : 'Explore our tours'} <span aria-hidden="true">→</span></a>
            </div>
          </div>
          <div className="contact-next"><h3>What happens next?</h3><p>Share your enquiry with Pearl Tours so we can discuss your plans, tailor the itinerary and work through the details together.</p></div>
        </aside>
      </div>
    </main>
    <Footer />
  </div>
}
