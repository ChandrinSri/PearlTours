import { useEffect, useRef, useState } from 'react'
import './splash.css'

const SESSION_KEY = 'pearl-splash-shown'
const MIN_TIME = 2000
const MAX_TIME = 4500
const FADE_TIME = 600

export function shouldShowSplash() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || location.hash) return false
  try { return sessionStorage.getItem(SESSION_KEY) !== 'true' } catch { return true }
}

export default function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [leaving, setLeaving] = useState(false)
  const complete = useRef(onComplete)
  complete.current = onComplete

  useEffect(() => {
    const root = document.documentElement
    const film = document.querySelector<HTMLVideoElement>('.pearl-home .hero video')
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    let minimumPassed = false
    let ready = !film || Boolean(connection?.saveData) || Boolean(film && film.readyState >= 3 && !film.paused)
    let dismissed = false
    let fadeTimer: number | undefined

    root.classList.add('pearl-splash-active')
    function finish() {
      try { sessionStorage.setItem(SESSION_KEY, 'true') } catch { /* Storage may be disabled. */ }
      complete.current()
    }
    function dismiss() {
      if (dismissed) return
      dismissed = true
      window.clearTimeout(minTimer)
      window.clearTimeout(maxTimer)
      if (motion.matches) { finish(); return }
      setLeaving(true)
      fadeTimer = window.setTimeout(finish, FADE_TIME)
    }
    function markReady() {
      ready = true
      if (minimumPassed) dismiss()
    }
    const minTimer = window.setTimeout(() => {
      minimumPassed = true
      // Hero can fall back to its still image when playback is unavailable.
      if (ready || !film?.getAttribute('src')) dismiss()
    }, MIN_TIME)
    const maxTimer = window.setTimeout(dismiss, MAX_TIME)
    film?.addEventListener('playing', markReady)
    film?.addEventListener('error', markReady)
    function onMotionChange() { if (motion.matches) dismiss() }
    motion.addEventListener('change', onMotionChange)

    return () => {
      root.classList.remove('pearl-splash-active')
      window.clearTimeout(minTimer)
      window.clearTimeout(maxTimer)
      window.clearTimeout(fadeTimer)
      film?.removeEventListener('playing', markReady)
      film?.removeEventListener('error', markReady)
      motion.removeEventListener('change', onMotionChange)
    }
  }, [])

  return <div className={`pearl-splash${leaving ? ' pearl-splash-leaving' : ''}`} role="status" aria-label="Loading Pearl Tours">
    <div className="pearl-splash-brand">
      <img src="pearl.png" alt="Pearl Tours" width="500" height="181" fetchPriority="high" />
      <p>Sri Lanka, at your pace.</p>
    </div>
    <div className="pearl-splash-loader" aria-hidden="true">
      <div className="pearl-splash-track"><span /></div>
      <p>Loading your journey</p>
    </div>
  </div>
}
