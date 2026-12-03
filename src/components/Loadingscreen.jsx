import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/portfolio'
import { asset } from '../asset'
import './Loadingscreen.css'

function shouldAnimate() {
  const choice = new URLSearchParams(location.search).get('aperture')
  let enabled = choice === 'on'
  try {
    if (choice === 'on') localStorage.setItem('play-aperture', 'yes')
    if (choice === 'auto') localStorage.removeItem('play-aperture')
    enabled = localStorage.getItem('play-aperture') === 'yes'
  } catch {}
  return enabled || !matchMedia('(prefers-reduced-motion: reduce)').matches
}

export default function Loadingscreen() {
  const dialog = useRef(null)
  const [visible, setVisible] = useState(() => !location.hash || location.hash === '#home')
  const [animate, setAnimate] = useState(true)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!visible) return
    const panel = dialog.current
    panel.showModal()
    const dismiss = () => setVisible(false)
    window.addEventListener('hashchange', dismiss)
    return () => {
      window.removeEventListener('hashchange', dismiss)
      panel.close()
    }
  }, [visible])

  useEffect(() => {
    if (!visible) return
    // Allow slow images to arrive before starting the reveal, with a bounded fallback.
    const timer = window.setTimeout(() => setVisible(false), ready ? 2500 : 4000)
    return () => window.clearTimeout(timer)
  }, [visible, ready, animate])

  function playAperture() {
    try { localStorage.setItem('play-aperture', 'yes') } catch {}
    setAnimate(true)
  }

  if (!visible) return null
  return (
    <dialog ref={dialog} className="Loadingscreen" data-playing={animate && ready} aria-labelledby="Loadingscreen-title"
      onCancel={() => setVisible(false)}>
        
      <div className="Loadingscreen-view">
        <img src={asset('images/Loadingscreen.webp')} fetchpriority="high"
          alt="Sunrise over a mist-filled Himalayan valley between snow-covered peaks"
          onLoad={() => setReady(true)} onError={() => setVisible(false)} />
      </div>
      <div className="Loadingscreen-bottom">
        <span id="Loadingscreen-title">{'(>:])'}</span>
      </div>
    </dialog>
  )
}
