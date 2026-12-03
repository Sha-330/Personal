import { useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Github } from 'lucide-react'
import { projects } from '../data/portfolio'
import { asset } from '../asset'

const filters = ['All','Flask','React','OpenCV']
const number = project => String(projects.indexOf(project) + 1).padStart(2, '0')

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(projects[0])
  const details = useRef(null)
  const reduced = useReducedMotion()
  const matches = (project, tag) => tag === 'All' || project.tech.includes(tag)
  function filterBy(tag) {
    setFilter(tag)
    if (!matches(selected, tag)) setSelected(projects.find(p => matches(p, tag)))
  }
  function inspect(project) {
    setSelected(project)
    requestAnimationFrame(() => {
      details.current.focus({ preventScroll: true })
      details.current.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth', block: 'center' })
    })
  }
  return <section id="projects" className="section">
    <h2>Project contact sheet</h2>
    <div className="actions mb-6" aria-label="Filter projects" role="group">
      {filters.filter(tag => projects.some(p => matches(p,tag))).map(tag => <button key={tag} aria-pressed={filter === tag} className={'btn '+(filter === tag ? 'primary' : '')} onClick={() => filterBy(tag)}>{tag === 'All' ? 'All ('+projects.length+')' : tag}</button>)}
    </div>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-6" id="project-grid">
      {projects.filter(p => matches(p, filter)).map(p => <button key={p.github} className="tile text-left" aria-controls="project-detail" aria-pressed={selected === p} onClick={() => inspect(p)}>
        <span className="mount"><img loading="lazy" src={asset(p.image)} alt="" /></span>
        <span className="caption"><small>{number(p)}</small>{p.title}</span>
      </button>)}
    </div>
    <article id="project-detail" tabIndex="-1" ref={details} aria-labelledby="detail-title" className="detail">
      <motion.div key={selected.github} initial={reduced ? false : { opacity: 0.7, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.36 }} className="detail-image">
        <img loading="lazy" src={asset(selected.image)} alt={selected.title + ' project screenshot'} />
      </motion.div>
      <div><p className="eyebrow">{number(selected)} / {projects.length} · {selected.tech.join(' / ')}</p>
        <h3 id="detail-title">{selected.title}</h3><p>{selected.description}</p>
        <div className="actions mt-4"><a className="btn" href={selected.github} target="_blank" rel="noreferrer"><Github size={16}/>View on GitHub</a>
          {selected.demo && <a className="btn" href={selected.demo} target="_blank" rel="noreferrer">Live demo</a>}
        </div>
      </div>
    </article>
  </section>
}
