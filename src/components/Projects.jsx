import { motion } from 'motion/react'
import { projects } from '../data.js'
import Reveal from './Reveal.jsx'

const grow = (delay) => ({
  initial: { scaleY: 0 },
  whileInView: { scaleY: 1 },
  viewport: { once: true },
  transition: { type: 'spring', stiffness: 80, damping: 12, delay },
})

const visuals = {
  delivery: () => visuals.banks(['Ops portal', 'CIB portal']),
  batch: () => (
    <div className="v-batch">
      <div className="stream">
        {Array.from({ length: 15 }, (_, i) => (
          <i key={i} style={{ top: `${(i % 5) * 20 + 4}%`, animationDelay: `${-(((i % 5) * 0.47 + Math.floor(i / 5) * 1.2) % 3.6)}s` }} />
        ))}
      </div>
      <div className="db">
        <span /><span /><span />
      </div>
    </div>
  ),
  portal: () => (
    <div className="v-portal">
      <div className="side"><i /><i /><i /><i /></div>
      <div className="main">
        <div className="tops"><i /><i /></div>
        <div className="bars">
          {[42, 66, 50, 82, 60, 96].map((h, i) => (
            <motion.i key={i} style={{ height: `${h}%` }} {...grow(0.2 + i * 0.08)} />
          ))}
        </div>
      </div>
    </div>
  ),
  banks: (names = ['Bank A', 'Bank B', 'Bank C', 'Bank D']) => (
    <div className="v-banks">
      {names.map((b, i) => (
        <div key={b}>
          <b>{b}</b>
          <span><i style={{ animationDelay: `${i * -0.7}s` }} /></span>
          <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#d2b06e" /><path d="M7 12.5l3.5 3.5L17 9" fill="none" stroke="#17120a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
      ))}
    </div>
  ),
  gift: () => <div className="v-pair">{visuals.portal()}{visuals.portal()}</div>,
  download: () => (
    <div className="v-files">
      {['CSV', 'Excel', 'PDF'].map((f, i) => (
        <motion.div
          key={f}
          className="file"
          initial={{ y: -70, rotate: 0 }}
          whileInView={{ y: 0, rotate: (i - 1) * 9 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 120, damping: 11, delay: 0.2 + i * 0.14 }}
        >
          <b>{f}</b><span><i style={{ animationDelay: `${i * 0.5}s` }} /></span>
        </motion.div>
      ))}
    </div>
  ),
  helpdesk: () => (
    <svg className="v-sla" viewBox="0 0 200 200">
      <circle cx="100" cy="100" r="76" fill="none" stroke="#fff" strokeOpacity=".16" strokeWidth="24" />
      <motion.circle
        cx="100" cy="100" r="76" fill="none" stroke="#cba761" strokeWidth="24" strokeLinecap="round"
        transform="rotate(-90 100 100)"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 0.72 }} viewport={{ once: true }}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      />
      <path d="M46 62A66 66 0 0 1 128 37" fill="none" stroke="#fff" strokeOpacity=".65" strokeWidth="5" strokeLinecap="round" />
      <g className="hand"><path d="M100 100V58" stroke="#fff" strokeWidth="7" strokeLinecap="round" /></g>
      <path d="M100 100l24 14" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
      <circle cx="100" cy="100" r="8" fill="#fff" />
    </svg>
  ),
}

export default function Projects() {
  return (
    <section id="projects" className="wrap section">
      <Reveal className="head"><h2>Projects at TBX</h2></Reveal>
      <div className="bento">
        {projects.map((p, i) => {
          const Visual = visuals[p.visual]
          return (
            <Reveal as="article" key={p.title} className={`project ${p.visual}`} delay={(i % 2) * 0.12}>
              <motion.div className="glass project-in" whileHover={{ y: -5 }} transition={{ type: 'spring', stiffness: 160, damping: 24 }}>
                <div className="visual" aria-hidden="true">{Visual()}</div>
                <div className="project-text">
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                </div>
              </motion.div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
