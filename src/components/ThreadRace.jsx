import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'motion/react'
import Reveal from './Reveal.jsx'

const COUNT = 48
const POOL = 8
// Fixed pseudo-random waits (seconds), so both sides race on identical work.
const WAITS = Array.from({ length: COUNT }, (_, i) => 0.7 + ((i * 37) % 11) / 14)

function schedule(workers) {
  const free = Array(workers).fill(0)
  return WAITS.map((wait) => {
    const w = free.indexOf(Math.min(...free))
    const start = free[w]
    free[w] = start + wait
    return { start, end: start + wait }
  })
}

const LANES = [
  { title: 'Fixed pool of 8 threads', note: 'Each thread waits on the bank before it can take the next statement.', plan: schedule(POOL) },
  { title: 'One virtual thread per statement', note: 'Waiting is cheap, so every fetch starts straight away.', plan: schedule(COUNT) },
]
const TOTAL = Math.max(...LANES.flatMap((l) => l.plan.map((p) => p.end)))

export default function ThreadRace() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const still = useReducedMotion()
  const [run, setRun] = useState(0)
  const [time, setTime] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (still) { setTime(run ? TOTAL : 1); return }
    let id
    const t0 = performance.now()
    const tick = (now) => {
      const t = Math.max(0, (now - t0) / 1000)
      setTime(Math.min(t, TOTAL))
      if (t < TOTAL) id = requestAnimationFrame(tick)
    }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [inView, run, still])

  const running = inView && time < TOTAL

  return (
    <section id="risk-radar" className="wrap section">
      <Reveal className="head split">
        <h2>Risk Radar fetches bank statements concurrently</h2>
        <p>
          Risk Radar is a module of Trusthub, the banking platform TBX sells as SaaS. It fetches end-of-day and
          beginning-of-day bank statements automatically. I built it on Java virtual threads, which
          raised throughput and cut processing latency.
        </p>
      </Reveal>
      <Reveal className="glass race" delay={0.1}>
        <div className="lanes" ref={ref}>
          {LANES.map((lane) => {
            const done = lane.plan.filter((p) => time >= p.end).length
            return (
              <div className="lane" key={lane.title}>
                <div className="lane-head">
                  <h3>{lane.title}</h3>
                  <output aria-live="off">{done} of {COUNT}</output>
                </div>
                <div className="tiles" aria-hidden="true">
                  {lane.plan.map((p, i) => {
                    const fill = inView ? Math.min(1, Math.max(0, (time - p.start) / (p.end - p.start))) : 0
                    return (
                      <span key={i} className={fill === 1 ? 'tile done' : 'tile'}>
                        <i style={{ transform: `scaleY(${fill})` }} />
                      </span>
                    )
                  })}
                </div>
                <p>{lane.note}</p>
              </div>
            )
          })}
        </div>
        <div className="race-foot">
          <button className="btn solid" disabled={running} onClick={() => { setTime(0); setRun(run + 1) }}>
            {running ? 'Fetching…' : 'Run it again'}
          </button>
          <p>A simplified simulation of 48 statement fetches, not production measurements.</p>
        </div>
      </Reveal>
    </section>
  )
}
