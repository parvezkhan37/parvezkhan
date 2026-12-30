import { motion } from 'motion/react'
import { skills } from '../data.js'
import Reveal from './Reveal.jsx'

const pop = {
  hidden: { opacity: 0, scale: 0.96, y: 16 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
}

export default function Skills() {
  return (
    <section id="skills" className="wrap section">
      <Reveal className="head"><h2>Skills</h2></Reveal>
      <div className="skills">
        {skills.map(([group, items]) => (
          <div className="skill-row" key={group}>
            <h3>{group}</h3>
            <motion.ul
              initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}
              transition={{ staggerChildren: 0.045 }}
            >
              {items.map((s) => (
                <motion.li key={s} className="glass skill" variants={pop} whileHover={{ y: -3 }}>{s}</motion.li>
              ))}
            </motion.ul>
          </div>
        ))}
      </div>
    </section>
  )
}
