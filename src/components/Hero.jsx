import { useEffect, useRef } from 'react'
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { profile, stats } from '../data.js'
import BankCard from './BankCard.jsx'
import Reveal from './Reveal.jsx'

const rise = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 90, damping: 16 } },
}

function Count({ value }) {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true })
  const still = useReducedMotion()
  useEffect(() => {
    if (!seen || still) return
    const run = animate(0, value, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => { if (ref.current) ref.current.textContent = Math.round(v) },
    })
    return () => run.stop()
  }, [seen, still, value])
  return <span ref={ref}>{value}</span>
}

export default function Hero() {
  const ref = useRef(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, still ? 0 : 50])
  const rotate = useTransform(scrollYProgress, [0, 1], [0, still ? 0 : 8])

  return (
    <section id="top" className="hero wrap" ref={ref}>
      <div className="hero-grid">
        <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.1, delayChildren: 0.15 }}>
          <h1>
            <span className="sr-only">{profile.name.join(' ')}</span>
            {profile.name.map((word, w) => (
              <span className="line" key={word} aria-hidden="true">
                {[...word].map((ch, i) => (
                  <motion.span
                    key={i}
                    initial={{ y: '115%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 + w * 0.14 + i * 0.035 }}
                  >
                    {ch}
                  </motion.span>
                ))}
              </span>
            ))}
          </h1>
          <motion.p className="role" variants={rise}>{profile.role} in {profile.location}</motion.p>
          <motion.p className="intro" variants={rise}>{profile.intro}</motion.p>
          <motion.div className="actions" variants={rise}>
            <a className="btn solid" href="#projects">See projects</a>
            <a className="btn glass" href={profile.resume} download>Download resume</a>
          </motion.div>
        </motion.div>
        <div>
        <motion.div className="hero-art" style={{ y, rotate }}>
          <span className="orbit" aria-hidden="true" />
          <BankCard />
        </motion.div>
        <p className="card-hint">Select the card to flip it</p>
        </div>
      </div>
      <dl className="stats">
        {stats.map((s, i) => (
          <Reveal key={s.label} className="glass stat" delay={i * 0.1}>
            <dt>{s.label}</dt>
            <dd>{s.prefix && <small>{s.prefix}</small>}<Count value={s.value} />{s.suffix}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  )
}
