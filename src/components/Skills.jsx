import { useEffect, useRef, useState } from 'react'

// tier 1 = most used, tier 2 = strong, tier 3 = comfortable
const LANGS = [
  { name: 'Python',     tier: 1 },
  { name: 'TypeScript', tier: 1 },
  { name: 'JavaScript', tier: 1 },
  { name: 'HTML / CSS', tier: 1 },
  { name: 'C++',        tier: 2 },
  { name: 'SQL',        tier: 2 },
  { name: 'PHP',        tier: 3 },
  { name: 'Golang',     tier: 3 },
]

const TECH = [
  {
    title: '▸ FRONTEND',
    color: 'cyan',
    tags: ['ReactJS', 'Redux', 'TypeScript', 'Bootstrap 5', 'HTML/CSS'],
  },
  {
    title: '▸ BACKEND',
    color: 'purple',
    tags: ['FastAPI', 'Laravel', 'REST API Design', 'Microservices', 'MySQL', 'PostgreSQL', 'Elasticsearch', 'WebSocket'],
  },
  {
    title: '▸ INFRA & DEVOPS',
    color: 'green',
    tags: ['Docker', 'Apache Kafka', 'Redis', 'AWS (S3)', 'Linux', 'CI/CD (GitHub Actions)', 'Prometheus', 'Grafana'],
  },
  {
    title: '▸ AI / LLM SYSTEMS',
    color: 'pink',
    tags: ['LangGraph', 'Google ADK', 'LiteLLM', 'OpenAI API', 'RAG', 'ChromaDB', 'RAGAS', 'Langfuse'],
  },
  {
    title: '▸ TOOLS & PRACTICES',
    color: 'amber',
    tags: ['Git', 'Docker Compose', 'cron jobs', 'Unit Testing (Pytest)', 'System Design', 'OOP', 'Design Patterns', 'Agile/Scrum', 'Code Review'],
  },
]

export default function Skills() {
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true) },
      { threshold: 0.15 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="skills" className="skills" ref={ref}>
      <div className="container">
        <div className="section-header">
          <p className="section-label">// SKILL TREE</p>
          <h2 className="section-heading">COMBAT <span>STATS</span></h2>
        </div>

        <div className="skills-grid">
          {/* Language chips */}
          <div>
            <div className="skill-category-title">LANGUAGES</div>
            <div className="lang-grid">
              {LANGS.map((l, i) => (
                <div
                  key={l.name}
                  className={`lang-chip tier-${l.tier}`}
                  style={{
                    opacity: visible ? 1 : 0,
                    transform: visible ? 'translateX(0)' : 'translateX(-12px)',
                    transition: `opacity .4s ease ${i * .06}s, transform .4s ease ${i * .06}s`,
                  }}
                >
                  {l.name}
                </div>
              ))}
            </div>
          </div>

          {/* Tech stack */}
          <div>
            <div className="skill-category-title">TECH STACK</div>
            {TECH.map(g => (
              <div key={g.title} className="tech-group">
                <div className="tech-group-title">{g.title}</div>
                <div className="tech-tags">
                  {g.tags.map(t => (
                    <span key={t} className={`tech-tag ${g.color}`}>{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
