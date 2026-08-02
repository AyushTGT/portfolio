import { useEffect, useRef, useState } from 'react'

const JOBS = [
  {
    company:  'VMock',
    role:     'Software Developer (Full-Stack)',
    period:   'June 2025 — Present',
    location: 'Gurugram, India',
    active:   true,
    bullets: [
      'Developed an AI multi-agent system for resume editing on Google ADK, routing a root agent to 7 specialist sub-agents on GPT-5.1/mini via LiteLLM for resume mutation, JD optimization, and scoring over FastAPI WebSockets.',
      'Architected an AI career-coaching backend on LangGraph, FastAPI, and GPT-4.1 where an LLM planner dynamically selects and orchestrates 16 specialized coaching agents and streams responses over WebSockets, with PostgreSQL-checkpointed state enabling fully resumable, human-in-the-loop conversations.',
      'Reduced manual effort by ~75% and processing time by ~90% across 50+ config workflows with LangGraph and FastAPI pipelines that auto-generate structured JSON configs from natural-language input via parallel LLM calls.',
      'Designed the REST backend and microservices for a production Resume Builder, including a parsing layer normalizing uploaded resumes into structured JSON at 90%+ field accuracy, backed by MySQL, Elasticsearch, and S3.',
      'Shipped the Resume Builder UI in 10+ languages with customizable sections and autofix on Redux, delivered cover letter generation end to end, and led the Bootstrap 3 to 5 migration, cutting page load ~20%.',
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
      'Cut rider fraud by 20% by integrating a third-party face-verification SDK that re-verifies riders by ride state, using DB flags to block impersonation and stop unwarranted cash payouts.',
      'Replaced fixed delivery windows with payment-tied slot scheduling, wrote Golang cron jobs syncing rider assignments, slot availability, and inventory across MySQL, lifting slot efficiency 10%, plus an ops calling panel.',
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
