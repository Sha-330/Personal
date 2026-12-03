import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { profile, skills, projects, experience } from './data/portfolio'
import { asset } from './asset'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Loadingscreen from './components/Loadingscreen'

function Reveal({ children }) {
  const reduce = useReducedMotion()
  return <motion.div initial={reduce ? false : { opacity: 0.75, y: 12 }}
    whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 'some' }}
    transition={{ duration: reduce ? 0 : 0.34 }}>{children}</motion.div>
}

function Journey() {
  const [all, setAll] = useState(false)
  return <section className="section" id="experience"><h2>Experience &amp; education</h2>
    <ol className="timeline" id="roles">{(all ? experience : experience.slice(0,3)).map(role => <li key={role.company}>
      <Reveal><p className="eyebrow">{role.period}</p><h3>{role.title}</h3><p>{role.company} · {role.location}</p>
        <details><summary>Role details</summary><p>{role.description}</p><p className="meta">{role.tech.join(' / ')}</p></details>
      </Reveal>
    </li>)}</ol>
    <button className="btn" aria-controls="roles" aria-expanded={all} onClick={() => setAll(!all)}>{all ? 'Show fewer roles' : 'See all '+experience.length+' roles'}</button>
    <div className="mt-8 grid gap-5"><div><h3>Education</h3><p>{profile.education}</p></div>
      <div><h3>Scouting achievements</h3><p>{profile.achievements.join(' · ')}</p></div>
    </div>
  </section>
}

export default function App() {
  const glow = useRef(null)
  useEffect(() => {
    const media = matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)')
    function move(e) {
      if (!media.matches) return
      glow.current.style.transform = 'translate('+e.clientX+'px,'+e.clientY+'px)'
      glow.current.style.opacity = '1'
    }
    function hide() { glow.current.style.opacity = '0' }
    window.addEventListener('pointermove', move)
    document.addEventListener('pointerleave', hide)
    return () => {
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', hide)
    }
  }, [])
  return <>
    <Loadingscreen />
    <a className="skip" href="#main">Skip to content</a><Navigation />
    <main id="main" className="wrap"><Hero /><Projects />
      <section id="about" className="section"><h2>About {profile.nameLines[0]}</h2>
        <Reveal><div className="about"><img src={asset(profile.portraits[0])} alt={profile.name} loading="lazy" />
          <div className="space-y-4"><p lang="ar" dir="rtl" className="greeting">{profile.greeting}</p>
            {profile.bio.map((p,i) => <p key={p} className={i === 0 ? 'intro' : ''}>{p}</p>)}
            <p className="eyebrow">{projects.length} projects / {experience.length} roles / {Object.keys(skills).length} skill groups</p>
            <details><summary>How I work</summary>{profile.principles.map(p => <p key={p.title}><strong>{p.title}.</strong> {p.description}</p>)}</details>
          </div></div></Reveal>
      </section>
      <section id="skills" className="section"><h2>Skills</h2>
        {Object.entries(skills).map(([name,items]) => <div className="skill-row" key={name}><h3>{name}</h3>
          <ul className="flex flex-wrap gap-2">{items.map(s => <li className="chip" key={s}>{s}</li>)}</ul></div>)}
      </section>
      <Journey /><Contact />
    </main>
    <footer className="wrap"><a className="brand" href="#home"><i aria-hidden="true">{'(>:])'}</i>{profile.name}</a><a href="#home">Back to top</a></footer>
    <div aria-hidden="true" className="cursor-glow" ref={glow} />
  </>
}
