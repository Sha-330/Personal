import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/portfolio'
import { asset } from '../asset'
import './horizon.css'

export default function HorizonIntro() {
  const dialog = useRef(null)
  const [visible, setVisible] = useState(() => !location.hash || location.hash === '#home')

  useEffect(() => {
    if (!visible) return
    const panel = dialog.current
    panel.showModal()
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const dismiss = () => setVisible(false)
    const timer = window.setTimeout(dismiss, reduced ? 1200 : 2500)
    window.addEventListener('hashchange', dismiss)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('hashchange', dismiss)
      panel.close()
    }
  }, [visible])

  if (!visible) return null
  return (
    <dialog ref={dialog} className="horizon" aria-labelledby="horizon-title"
      onCancel={() => setVisible(false)}>
      <div className="horizon-top">
        <span>{profile.name}　/　Widescreen</span>
        <button type="button" onClick={() => setVisible(false)}>Skip</button>
      </div>
      <div className="horizon-view">
        <img src={asset('images/himalayan-sunrise.webp')} fetchpriority="high"
          alt="Sunrise over a mist-filled Himalayan valley between snow-covered peaks"
          onError={() => setVisible(false)} />
      </div>
      <div className="horizon-bottom">
        <span id="horizon-title">{'(>:])'}</span>
        <span aria-hidden="true">&gt; open aperture</span>
      </div>
    </dialog>
  )
}
