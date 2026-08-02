import { useEffect, useRef, useState } from 'react'

const PROJECTS = [
  {
    num:   '01',
    title: 'Autonomous Financial Advisor Agent',
    stack: ['Python', 'LLaMA 3.3 70B (Groq)', 'LangGraph', 'ChromaDB', 'Langfuse'],
    bullets: [
      'Engineered an agentic advisor over a 9-tool loop that traces Indian market news through sector beta to per-stock basis-point portfolio impact rather than summarizing headlines, with a rule-based conflict resolver for cases like earnings beats where the stock still drops, backed by ChromaDB RAG over live yfinance and news data.',
      'Hardened it with input/output guardrails blocking out-of-scope and guaranteed-return language, a deterministic confidence scorer, and a RAGAS eval suite scoring 0.85 across faithfulness/relevancy/precision/recall, used to A/B two prompt versions and raise conflict-handling and actionability by 4+ points, traced through Langfuse.',
    ],
    link: 'https://github.com/AyushTGT/Stock-Agent',
  },
  {
    num:   '02',
    title: 'Fault-Tolerant Distributed Task Queue',
    stack: ['Python', 'FastAPI', 'Apache Kafka', 'Redis', 'Docker', 'Prometheus', 'Grafana'],
    bullets: [
      'Built a task queue with at-least-once delivery, retries, full-jitter exponential backoff, automatic DLQ routing, using atomic Redis Lua transitions, cross-process locking, and idempotency keys to prevent duplicate runs.',
      'Deployed it as a 9-service Docker Compose stack with a GitHub Actions CI/CD pipeline and Prometheus/Grafana dashboards tracking throughput, P95 < 80ms / P99 < 150ms latency, and DLQ rates across the cluster.',
    ],
    link: 'https://github.com/AyushTGT/Task_Queue',
  },
  {
    num:   '03',
    title: 'User & Task Management System',
    stack: ['React', 'Node.js', 'MySQL', 'JWT', 'Docker', 'CI/CD', 'REST APIs'],
    bullets: [
      'Built a Jira-style task and workflow management platform with dynamic Kanban boards, role-based access control, and REST APIs to manage projects, tasks, and user workflows.',
      'Implemented backend logic and database schemas supporting task lifecycles, secure authentication (JWT, CAPTCHA, email verification), real-time notifications, CORS policies, and automated CI/CD with Dockerized deployment reducing setup to ~15 minutes.',
    ],
    link: 'https://github.com/AyushTGT',
  },
  {
    num:   '04',
    title: 'Adaptive Traffic Signal Control via RL',
    stack: ['Python', 'Reinforcement Learning', 'SUMO', 'TRACI', 'OpenStreetMap'],
    bullets: [
      'Developed a reinforcement learning framework for adaptive traffic intersection control, reducing average vehicle waiting time by 20% and improving throughput across multi-junction simulations.',
      'Integrated OpenStreetMap data with SUMO Simulator and TRACI API to model real-world traffic scenarios; built a priority routing system that measurably reduced emergency vehicle response time.',
    ],
    link: 'https://github.com/AyushTGT',
  },
]

export default function Projects() {
  const refs = useRef([])
  const [vis, setVis] = useState(new Set())

  useEffect(() => {
    const obs = refs.current.map((el, i) => {
      if (!el) return null
      const o = new IntersectionObserver(
        ([e]) => { if (e.isIntersecting) setVis(p => new Set([...p, i])) },
        { threshold: 0.1 }
      )
      o.observe(el)
      return o
    })
    return () => obs.forEach(o => o?.disconnect())
  }, [])

  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="section-header">
          <p className="section-label">// SYSTEM BUILDS</p>
          <h2 className="section-heading">FEATURED <span>PROJECTS</span></h2>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((p, i) => (
            <div
              key={p.num}
              ref={el => refs.current[i] = el}
              className="project-card"
              style={{
                opacity:   vis.has(i) ? 1 : 0,
                transform: vis.has(i) ? 'translateY(0)' : 'translateY(32px)',
                transition: `opacity .6s ease ${i * .12}s, transform .6s ease ${i * .12}s`,
              }}
            >
              <div className="project-number">PROJECT_{p.num}</div>
              <div className="project-title">{p.title}</div>
              <div className="project-stack">
                {p.stack.map(s => <span key={s} className="stack-tag">{s}</span>)}
              </div>
              <ul className="project-bullets">
                {p.bullets.map((b, j) => <li key={j}>{b}</li>)}
              </ul>
              {p.link && (
                <a
                  href={p.link}
                  target="_blank" rel="noopener noreferrer"
                  className="project-link"
                >
                  ⬡ VIEW ON GITHUB
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
