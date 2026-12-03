import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { profile } from '../data/portfolio'
import { asset } from '../asset'
import './celluloid.css'

function Role({ still }) {
  const [text, setText] = useState('')
  const [roleIndex, setRoleIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  const roles = profile.roles
  const currentRole = roles[roleIndex] || ''

  useEffect(() => {
    if (still || !roles.length) return

    let delay = deleting ? 50 : 100

    if (!deleting && text === currentRole) {
      delay = 1800
    } else if (deleting && text === '') {
      delay = 300
    }

    const timer = setTimeout(() => {
      if (!deleting && text === currentRole) {
        setDeleting(true)
      } else if (deleting && text === '') {
        setDeleting(false)
        setRoleIndex((prev) => (prev + 1) % roles.length)
      } else {
        setText(
          currentRole.substring(
            0,
            text.length + (deleting ? -1 : 1)
          )
        )
      }
    }, delay)

    return () => clearTimeout(timer)
  }, [text, deleting, roleIndex, currentRole, still, roles])

  return (
    <p className="eyebrow">
      <span className="sr-only">{roles.join(', ')}</span>

      <span aria-hidden="true">
        {still ? currentRole : text}
        <span className="typing-cursor">|</span>
      </span>
    </p>
  )
}
export default function Hero() {
  const reduce = useReducedMotion()
  const [manualPause, setManualPause] = useState(null)
  const still = manualPause ?? Boolean(reduce)
  const player = useRef(null)
  const [wantsSound, setWantsSound] = useState(null)
  const [audioError, setAudioError] = useState(false)
  const [audible, setAudible] = useState(false)

  useEffect(() => {
    if (still) player.current?.pause()
  }, [still])

  function startMusic() {
    const audio = player.current
    if (!audio) return
    setAudioError(false)
    audio.volume = 0.55
    audio.play().catch(error => {
      if (error.name !== 'AbortError') setAudioError(true)
    })
  }

  function toggleFilm() {
    setManualPause(!still)
    if (still && wantsSound !== false) startMusic()
    else player.current?.pause()
  }

  function toggleSound() {
    if (audible) {
      setWantsSound(false)
      player.current.pause()
    } else {
      setWantsSound(true)
      setManualPause(false)
      startMusic()
    }
  }

  return <section id="home" className="hero">
    <div><Role still={reduce || still} /><h1>{profile.nameLines.map(s => <span key={s}>{s}</span>)}</h1>
      <p className="tagline">{profile.tagline}</p>
      <div className="actions"><a className="btn primary" href="#projects">View work</a><a className="btn" href="#contact">Contact</a></div>
      {profile.resume ? <a className="resume" href={asset(profile.resume)} download>Download résumé</a> : <p className="resume">Résumé unavailable</p>}
    </div>
    <div className="film" data-paused={still}>
      <div className="track" style={{ animationPlayState: still ? 'paused' : 'running' }}>
        {[0,1].map(copy => <div className="strip" key={copy} aria-hidden={copy === 1 || undefined}>
          {profile.portraits.map((path,i) => <img src={asset(path)} key={path} alt={copy ? '' : profile.name + ', portrait ' + (i+1)} />)}
        </div>)}
      </div>
      {profile.soundtrack && <audio key={profile.soundtrack} ref={player} src={asset(profile.soundtrack)} loop preload="none"
        onPlaying={() => setAudible(true)} onPause={() => setAudible(false)}
        onError={() => { setAudible(false); setAudioError(true) }} />}
      <div className="film-controls">
      {profile.soundtrack && <button type="button" className="pause" onClick={toggleSound}
        aria-label={audible ? 'Mute soundtrack' : 'Play film with sound'}>
        {audible ? <Volume2 size={16} /> : <VolumeX size={16} />}
        {audible ? 'Mute' : 'Sound on'}
      </button>}
      <button type="button" className="pause" aria-label={still ? 'Play film strip' : 'Pause film strip'} onClick={toggleFilm}>
        {still ? <Play size={16} /> : <Pause size={16} />}
        {still ? 'Play' : 'Pause'}
      </button>
      </div>
      {audioError && <span role="status" className="film-error">Audio unavailable. Try Sound on again.</span>}
    </div>
  </section>
}
