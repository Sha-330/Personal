import { useEffect, useState } from 'react'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { motion, useScroll } from 'framer-motion'
import { profile } from '../data/portfolio'
import './brand.css'

const links = [['projects','Work'], ['about','About'], ['skills','Skills'], ['experience','Journey'], ['contact','Contact']]

export default function Navigation() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(() => (document.documentElement.dataset.theme ||
    (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark')
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [dark])

  useEffect(() => {
    const media = matchMedia('(prefers-color-scheme: dark)')
    function sync() {
      let saved
      try { saved = localStorage.getItem('proof-theme') } catch {}
      setDark(saved ? saved === 'dark' : media.matches)
    }
    media.addEventListener('change', sync)
    window.addEventListener('storage', sync)
    return () => {
      media.removeEventListener('change', sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  useEffect(() => {
    function update() {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        setActive('contact')
        return
      }
      const visible = links.filter(([id]) => document.getElementById(id)?.getBoundingClientRect().top <= 130)
      setActive(visible.at(-1)?.[0] || 'home')
    }
    function escape(event) {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        document.getElementById('menu-toggle')?.focus()
      }
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    window.addEventListener('keydown', escape)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      window.removeEventListener('keydown', escape)
    }
  }, [open])

  function toggleTheme() {
    try { localStorage.setItem('proof-theme', dark ? 'light' : 'dark') } catch {}
    setDark(!dark)
  }

  return <header className="mast">
    <motion.div aria-hidden="true" className="progress" style={{ scaleX: scrollYProgress }} />
    <div className="wrap nav-inner">
      <a className="brand" href="#home" onClick={() => setOpen(false)}><i aria-hidden="true">{'(>:])'}</i>{profile.name}</a>
      <button id="menu-toggle" className="mobile-menu icon" aria-label="Navigation menu" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <nav id="nav-links" aria-label="Main navigation" className={open ? 'opened' : ''}>
        {links.map(([id,text]) => <a key={id} href={'#'+id} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>{text}</a>)}
      </nav>
      <button className="icon" aria-label={'Switch to '+(dark ? 'light' : 'dark')+' theme'} onClick={toggleTheme}>{dark ? <Sun /> : <Moon />}</button>
    </div>
  </header>
}
