import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { awards, education, job } from '../data.js'
import Reveal from './Reveal.jsx'

export default function Experience() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 26 })

  return (
    <section id="experience" className="wrap section">
      <div className="exp">
        <Reveal className="exp-side">
          <h2>Experience</h2>
          <h3>{job.title}</h3>
          <p>{job.company}<br />{job.place}<br />{job.period}</p>
        </Reveal>
        <div className="timeline" ref={ref}>
          <div className="rail" aria-hidden="true"><motion.i style={{ scaleY }} /></div>
          <ol>
            {job.points.map(([title, text]) => (
              <li key={title}>
                <motion.span
                  className="bead" aria-hidden="true"
                  initial={{ scale: 0 }} whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: '0px 0px -35% 0px' }}
                  transition={{ type: 'spring', stiffness: 260, damping: 13 }}
                />
                <Reveal className="glass point"><h4>{title}</h4><p>{text}</p></Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="awards">
        {awards.map((a, i) => (
          <Reveal as="article" key={a.title} className="award" delay={i * 0.12}>
            <motion.div
              className="medal" aria-hidden="true"
              initial={{ rotateY: -180 }} whileInView={{ rotateY: 0 }} viewport={{ once: true }}
              transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 + i * 0.15 }}
            >
              <svg viewBox="0 0 24 24"><path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.7l5.9-.8z" fill="currentColor" stroke="currentColor" strokeLinejoin="round" /></svg>
            </motion.div>
            <div><h3>{a.title}</h3><p>{a.date}. {a.text}</p></div>
          </Reveal>
        ))}
      </div>

      <Reveal className="edu">
        <h2>Education</h2>
        <ul>
          {education.map((e) => (
            <li key={e.title}><h3>{e.title}</h3><p>{e.place}</p>{e.note && <p>{e.note}</p>}</li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
