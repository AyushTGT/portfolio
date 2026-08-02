import { useEffect, useRef, useState } from 'react'

const TITLES = [
  'Software Engineer',
  'Full Stack Developer',
  'LLM Systems Builder',
]

function useTyping(texts) {
  const [idx, setIdx]     = useState(0)
  const [text, setText]   = useState('')
  const [deleting, setDel]= useState(false)

  useEffect(() => {
    const current = texts[idx]
    let t
    if (!deleting && text === current) {
      t = setTimeout(() => setDel(true), 2200)
    } else if (deleting && text === '') {
      setDel(false)
      setIdx(i => (i + 1) % texts.length)
    } else {
      t = setTimeout(
        () => setText(s => deleting ? s.slice(0, -1) : current.slice(0, s.length + 1)),
        deleting ? 45 : 95
      )
    }
    return () => clearTimeout(t)
  }, [text, deleting, idx, texts])

  return text
}

function useParticles(canvasRef) {
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let raf

    const resize = () => {
      canvas.width  = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const NUM = 70
    const particles = Array.from({ length: NUM }, () => ({
      x:  Math.random() * canvas.width,
      y:  Math.random() * canvas.height,
      vx: (Math.random() - .5) * .4,
      vy: (Math.random() - .5) * .4,
      r:  Math.random() * 1.8 + .6,
      col: Math.random() > .5 ? '#8b5cf6' : '#06b6d4',
      a:  Math.random() * .45 + .1,
    }))

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0 || p.x > canvas.width)  p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.col + Math.floor(p.a * 255).toString(16).padStart(2,'0')
        ctx.fill()
      })
      // connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const d  = Math.sqrt(dx*dx + dy*dy)
          if (d < 110) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(139,92,246,${.14 * (1 - d/110)})`
            ctx.lineWidth = .5
            ctx.stroke()
          }
        }
      }
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [canvasRef])
}

export default function Hero() {
  const canvasRef = useRef(null)
  const typed     = useTyping(TITLES)
  useParticles(canvasRef)

  return (
    <section id="home" className="hero">
      <canvas ref={canvasRef} className="particles-canvas" />
      <div className="hero-content">
        <div className="status-bar">
          <span className="status-dot" />
          <span>SYSTEM.EXE — PORTFOLIO v2026</span>
          <span className="status-online">● ONLINE</span>
        </div>

        <h1 className="hero-name">AYUSH TOMAR</h1>

        <div className="hero-title">
          <span className="bracket">&gt;&nbsp;</span>
          <span className="typing-text">{typed}</span>
          <span className="cursor">_</span>
        </div>

        <p className="hero-summary">
          IIT Roorkee CS alumnus and Software Engineer with 1 year of experience building end-to-end features
          across React/Redux frontends and Python/FastAPI backends, and shipping production multi-agent LLM
          systems. Skilled in REST API design, microservices, MySQL, PostgreSQL, Elasticsearch, Redis, Kafka,
          WebSockets, AWS, Docker, and CI/CD.
        </p>

        <div className="hero-stats">
          <div className="stat-item">
            <span className="stat-label">LOCATION</span>
            <span className="stat-value">Gurugram, India</span>
          </div>
          <div className="stat-divider">|</div>
          <div className="stat-item">
            <span className="stat-label">BASE</span>
            <span className="stat-value">IIT Roorkee '25</span>
          </div>
          <div className="stat-divider">|</div>
          <div className="stat-item">
            <span className="stat-label">CF RATING</span>
            <span className="stat-value cyan">1459</span>
          </div>
          <div className="stat-divider">|</div>
          <div className="stat-item">
            <span className="stat-label">CF GLOBAL RANK</span>
            <span className="stat-value pink">#88</span>
          </div>
          <div className="stat-divider">|</div>
          <div className="stat-item">
            <span className="stat-label">JEE ADVANCED</span>
            <span className="stat-value green">AIR 1727</span>
          </div>
          <div className="stat-divider">|</div>
          <div className="stat-item">
            <span className="stat-label">CGPA</span>
            <span className="stat-value" style={{ color: 'var(--amber)' }}>8.665</span>
          </div>
        </div>

        <div className="hero-actions">
          <a
            href="https://github.com/AyushTGT"
            target="_blank" rel="noopener noreferrer"
            className="btn btn-primary"
          >
            ⬡ GITHUB
          </a>
          <a
            href="https://www.linkedin.com/in/ayusht03"
            target="_blank" rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            ◈ LINKEDIN
          </a>
          <a href="mailto:ayushtomar.iis@gmail.com" className="btn btn-outline">
            ✉ CONTACT
          </a>
        </div>
      </div>
    </section>
  )
}
