import { useEffect, useRef, useState } from 'react'

const PROJECTS = [
  {
    num:   '01',
    title: 'Fault-Tolerant Distributed Task Queue',
    stack: ['Python', 'FastAPI', 'Apache Kafka', 'Redis', 'Docker', 'Prometheus', 'Grafana'],
    bullets: [
      'Architected a production-grade scalable task queue supporting at-least-once delivery across 2 concurrent worker replicas consuming from 3 Kafka topics (6 partitions), with configurable retry policies, full-jitter exponential backoff, and automatic DLQ routing.',
      'Engineered atomic Redis Lua state machine transitions with cross-process locking (SET NX EX) and idempotency key deduplication; deployed a 9-service Docker Compose stack with Prometheus scraping (6 custom metrics) and Grafana dashboards monitoring P95/P99 latency and DLQ rates.',
    ],
    link: 'https://github.com/AyushTGT',
  },
  {
    num:   '02',
    title: 'User & Task Management System',
    stack: ['React', 'Node.js', 'MySQL', 'JWT', 'Docker', 'CI/CD', 'REST APIs'],
    bullets: [
      'Built a Jira-style task and workflow management platform with dynamic Kanban boards, role-based access control, and REST APIs to manage projects, tasks, and user workflows.',
      'Implemented backend logic and database schemas supporting task lifecycles, secure authentication (JWT, CAPTCHA, email verification), real-time notifications, CORS policies, and automated CI/CD with Dockerized deployment reducing setup to ~15 minutes.',
    ],
    link: 'https://github.com/AyushTGT',
  },
  {
    num:   '03',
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
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
