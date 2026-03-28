import { useEffect, useRef, useState } from 'react'

const JOBS = [
  {
    company:  'VMock',
    role:     'Software Developer',
    period:   'June 2025 — Present',
    location: 'Gurugram, India',
    active:   true,
    bullets: [
      'Engineered RESTful backend services for a production Resume Builder platform — MySQL schemas, Elasticsearch indexing, and third-party API integrations across a multi-service architecture.',
      'Architected and shipped a full-stack multi-template Resume Builder from scratch supporting 10+ languages, customizable sections, and autofix functionality; Redux state management reduced state-related bugs by 60%.',
      'Developed 3 internal admin configuration panels and led frontend migration from Bootstrap 3 → 5, cutting manual processing time by 70% and improving page load performance.',
      'Automated structured JSON output via LangGraph-orchestrated LLM pipelines, eliminating 75% of manual effort and reducing data processing time by 90% across 5+ workflow types.',
    ],
  },
  {
    company:  'GatepaxAI',
    role:     'Software Developer Intern',
    period:   'Feb. 2025 — Mar. 2025',
    location: 'Remote',
    active:   false,
    bullets: [
      'Built 8+ responsive React/TypeScript frontend components for an AI-powered B2B sales platform; integrated REST APIs to deliver a real-time analytics dashboard tracking lead generation and conversion metrics.',
      'Established OAuth 2.0 flows (Google, Microsoft) with JWT token management and centralized Redux state, reducing enterprise user onboarding friction.',
    ],
  },
  {
    company:  'Zepto',
    role:     'Software Engineering Intern',
    period:   'May 2024 — July 2024',
    location: 'Bangalore, India',
    active:   false,
    bullets: [
      'Designed and delivered 3 core rider operations features — Admin Panel Calling, Rider Impersonation Prevention, slot selection — improving operational efficiency by 20% and eliminating fraudulent activity.',
      'Delivered scalable REST APIs with MySQL integrations, third-party service connections, and automated cron jobs for background processing, reducing manual operations by 30%.',
    ],
  },
]

export default function Experience() {
  const refs = useRef([])
  const [vis, setVis] = useState(new Set())

  useEffect(() => {
    const obs = refs.current.map((el, i) => {
      if (!el) return null
      const o = new IntersectionObserver(
        ([e]) => { if (e.isIntersecting) setVis(prev => new Set([...prev, i])) },
        { threshold: 0.18 }
      )
      o.observe(el)
      return o
    })
    return () => obs.forEach(o => o?.disconnect())
  }, [])

  return (
    <section id="experience" className="experience">
      <div className="container">
        <div className="section-header">
          <p className="section-label">// MISSION LOG</p>
          <h2 className="section-heading">WORK <span>EXPERIENCE</span></h2>
        </div>

        <div className="timeline">
          {JOBS.map((job, i) => (
            <div
              key={job.company}
              ref={el => refs.current[i] = el}
              className={`timeline-item${vis.has(i) ? ' visible' : ''}`}
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <div className={`timeline-dot ${job.active ? 'active' : 'past'}`} />
              <div className="card">
                <div className="job-header">
                  <div>
                    <div className="job-title">{job.role}</div>
                    <div className="job-company">
                      {job.active && <span className="current-badge">ACTIVE</span>}
                      {job.company}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div className="job-period">{job.period}</div>
                    <div className="job-location">{job.location}</div>
                  </div>
                </div>
                <ul className="job-bullets">
                  {job.bullets.map((b, j) => <li key={j}>{b}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
