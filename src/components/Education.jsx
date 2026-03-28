import { useEffect, useRef, useState } from 'react'

function useCounter(target, active, duration = 1400) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!active) return
    let start = null
    const step = (ts) => {
      if (!start) start = ts
      const progress = Math.min((ts - start) / duration, 1)
      // ease-out
      const eased = 1 - Math.pow(1 - progress, 3)
      setVal(Math.floor(eased * target))
      if (progress < 1) requestAnimationFrame(step)
      else setVal(target)
    }
    requestAnimationFrame(step)
  }, [active, target, duration])
  return val
}

export default function Education() {
  const [vis, setVis] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVis(true) },
      { threshold: 0.15 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  const cfRating  = useCounter(1459, vis, 1600)
  const problems  = useCounter(700,  vis, 1400)
  const cfRank    = useCounter(88,   vis, 1000)
  const jeeRank   = useCounter(1727, vis, 1800)

  return (
    <section id="education" className="education" ref={ref}>
      <div className="container">
        <div className="section-header">
          <p className="section-label">// ORIGIN STORY</p>
          <h2 className="section-heading">EDUCATION & <span>ACHIEVEMENTS</span></h2>
        </div>

        {/* Education card */}
        <div
          className="card edu-card"
          style={{
            opacity:   vis ? 1 : 0,
            transform: vis ? 'translateY(0)' : 'translateY(28px)',
            transition: 'opacity .6s ease, transform .6s ease',
          }}
        >
          <span className="edu-badge">TIER 1 INSTITUTION</span>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', alignItems: 'flex-start' }}>
            <div>
              <div className="edu-institute">Indian Institute of Technology Roorkee</div>
              <div className="edu-degree">B.Tech, Electrical Engineering — Minor in Computer Science</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: 'var(--mono)', fontSize: '.68rem', color: 'var(--text-muted)' }}>Aug. 2021 — May 2025</div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: '.68rem', color: 'var(--text-muted)' }}>Roorkee, India</div>
            </div>
          </div>
          <div className="edu-stats" style={{ marginTop: '1.5rem' }}>
            <div className="edu-stat">
              <span className="edu-stat-label">CGPA</span>
              <span className="edu-stat-value">8.665 / 10</span>
            </div>
            <div className="edu-stat">
              <span className="edu-stat-label">DURATION</span>
              <span className="edu-stat-value" style={{ color: 'var(--purple)' }}>4 YEARS</span>
            </div>
            <div className="edu-stat">
              <span className="edu-stat-label">MAJOR</span>
              <span className="edu-stat-value" style={{ color: 'var(--pink)', fontSize: '.85rem' }}>ELECTRICAL ENG.</span>
            </div>
            <div className="edu-stat">
              <span className="edu-stat-label">MINOR</span>
              <span className="edu-stat-value" style={{ color: 'var(--amber)', fontSize: '.85rem' }}>COMPUTER SCIENCE</span>
            </div>
          </div>
        </div>

        {/* CP achievements with animated counters */}
        <div
          className="cp-card"
          style={{
            opacity:   vis ? 1 : 0,
            transform: vis ? 'translateY(0)' : 'translateY(28px)',
            transition: 'opacity .6s .2s ease, transform .6s .2s ease',
          }}
        >
          <div className="cp-title">// COMPETITIVE PROGRAMMING ACHIEVEMENTS</div>
          <div className="cp-stats">
            <div className="cp-stat">
              <span className="cp-stat-value">{cfRating}</span>
              <span className="cp-stat-label">CODEFORCES RATING</span>
            </div>
            <div className="cp-stat">
              <span className="cp-stat-value" style={{ color: 'var(--cyan)' }}>{problems}+</span>
              <span className="cp-stat-label">DSA PROBLEMS SOLVED</span>
            </div>
            <div className="cp-stat">
              <span className="cp-stat-value" style={{ color: 'var(--pink)' }}>#{cfRank}</span>
              <span className="cp-stat-label">CODEFORCES GLOBAL RANK</span>
            </div>
            <div className="cp-stat">
              <span className="cp-stat-value" style={{ color: 'var(--amber)' }}>{jeeRank}</span>
              <span className="cp-stat-label">JEE ADVANCED AIR</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
