import React, { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import FeatureTabs from './components/FeatureTabs'
import WhyChooseUs from './components/WhyChooseUs'
import Pricing from './components/Pricing'
import Testimonials from './components/Testimonials'
import GetStartedForm from './components/GetStartedForm'
// import SolutionDetail from './pages/SolutionDetail'
import WhoDetail from './pages/WhoDetail'

function AnimatedH2({ text }) {
  const words = text.split(' ')
  return (
    <h2>
      {words.map((w, i) => (
        <span key={i} className="pop-word" style={{ animationDelay: `${i * 50}ms`, marginRight: '6px', display: 'inline-block' }}>
          {w}
        </span>
      ))}
    </h2>
  )
}

function AnimatedHeading({ text, accentIndex = 0 }) {
  const words = text.split(' ')
  return (
    <h1>
      {words.map((w, i) => (
        <span key={i} className={`pop-word ${i === accentIndex ? 'accent' : ''}`} style={{ animationDelay: `${i * 70}ms`, marginRight: '8px', display: 'inline-block' }}>
          {w}
        </span>
      ))}
    </h1>
  )
}

function Typewriter({ phrases, speed = 70, pause = 900, loop = true, deleteOnFinish = true }) {
  const [index, setIndex] = useState(0)
  const [subIndex, setSubIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [blink, setBlink] = useState(true)
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    if (finished) return
    if (!phrases || phrases.length === 0) return

    if (!isDeleting && subIndex === phrases[index].length + 1) {
      if (!loop && index === phrases.length - 1 && !deleteOnFinish) {
        setFinished(true)
        return
      }

      const t = setTimeout(() => setIsDeleting(true), pause)
      return () => clearTimeout(t)
    }

    if (isDeleting && subIndex === 0) {
      setIsDeleting(false)
      setIndex((i) => (i + 1) % phrases.length)
      return
    }

    const interval = setTimeout(() => {
      setSubIndex((prev) => prev + (isDeleting ? -1 : 1))
    }, isDeleting ? Math.max(20, speed / 2) : speed)

    return () => clearTimeout(interval)
  }, [subIndex, index, isDeleting, phrases, speed, pause, loop, deleteOnFinish, finished])

  useEffect(() => {
    const b = setInterval(() => setBlink((s) => !s), 500)
    return () => clearInterval(b)
  }, [])

  return (

    <p className={`lead typewriter ${finished ? 'finished' : ''}`} aria-live="polite">
      <span>
        <span className="accent-m">
          {phrases[index].charAt(0)}
        </span>
        {phrases[index].slice(1, subIndex)}
      </span>
      <span className="cursor" style={{ opacity: blink ? 1 : 0 }} />
    </p>
  )
}

function Section({ id, title, children }) {
  return (
    <section id={id} className="page-section">
      <div className="container">
        <AnimatedH2 text={title} />
        {children}
      </div>
    </section>
  )
}

function Home() {
  const location = useLocation()

  useEffect(() => {
    const id = (location.state || {}).scrollTo
    if (id) {
      setTimeout(() => {
        const el = document.getElementById(id)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
          window.history.replaceState({}, '')
        }
      }, 80)
    }
  }, [location])

  useEffect(() => {
    const startCounter = (el) => {
      const target = parseInt(el.dataset.target || '0', 10)
      if (!target) return
      if (el._started) return
      el._started = true

      const duration = 1200
      const start = performance.now()
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1)
        const value = Math.floor(progress * target)
        el.textContent = value.toString()
        if (progress < 1) requestAnimationFrame(step)
        else el.textContent = target.toString()
      }
      requestAnimationFrame(step)
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const el = entry.target
        if (entry.isIntersecting) {
          el.classList.add('in-view')
          const counts = el.querySelectorAll('.count')
          counts.forEach((c) => startCounter(c))
        }
      })
    }, { threshold: 0.18 })

    const sections = document.querySelectorAll('.page-section')
    sections.forEach((s) => observer.observe(s))

    const hero = document.querySelector('.hero')
    if (hero) setTimeout(() => hero.classList.add('in-view'), 80)

    return () => observer.disconnect()
  }, [])

  return (
    <main>
      <section id="home" className="hero">
        <div className="hero-inner">
          <AnimatedHeading text="Expense Monitoring" accentIndex={0} />
          <p className="lead">Find out our best feature to track your prediction expense daily with beautiful interface.</p>
          <Typewriter
            phrases={[
              "Man-Power",
              "Material Management",
              "Measurement"
            ]}
          />
          <br />

          <a className="cta-hero" href="#get-started">Get Started</a>
        </div>
      </section>

      <Section id="about" title="About Us">
        <div className="about-grid">
          <div className="about-image" aria-hidden>
            <img src="/src/assets/image3.jpg" alt="Team collaboration illustration" />
          </div>

          <div className="about-content">
            <p className="lead">A smart and flexible management solution designed to streamline operations for construction and other material-driven businesses.</p>
            <ul className="about-points">
              <li><strong>Reliable:</strong> Built for construction workflows and material tracking.</li>
              <li><strong>Fast:</strong> Real-time dashboards and reports.</li>
              <li><strong>Secure:</strong> Role-based access controls and audit logs.</li>
            </ul>
            <div className="counters" aria-hidden>
              <div className="counter">
                <div className="count" data-target="120">0</div>
                <div className="label">Projects</div>
              </div>
              <div className="counter">
                <div className="count" data-target="45">0</div>
                <div className="label">Teams</div>
              </div>
              <div className="counter">
                <div className="count" data-target="98">0</div>
                <div className="label">Satisfaction</div>
              </div>
            </div>
          </div>

          <div className="future-enhancements-item">
             <h3>Future Enhancements</h3>
             <div className="about-image-2" aria-hidden>
                <p className='lead'>Future updates will focus on intelligent AI recommendations powered by historical analytics, enabling data-driven decisions and improved project outcomes.</p>
             </div>
          </div>
        </div>
      </Section>

      <Section id="features" title="Features">
        <div className="features-grid">
          <FeatureTabs />
        </div>
      </Section>

      <Section id="why-choose-us" title="Why Choose Us">
        <WhyChooseUs />
      </Section>

      <Section id="testimonials" title="Testimonials">
        <Testimonials />
      </Section>

      <Section id="pricing" title="Pricing">
        <Pricing />
      </Section>

      <Section id="get-started" title="">
        <GetStartedForm />
      </Section>
    </main>
  )
}

function AppRoutes() {
  const location = useLocation()
  const [transitionActive, setTransitionActive] = useState(false)

  useEffect(() => {
    setTransitionActive(true)
    const t = setTimeout(() => setTransitionActive(false), 700)
    return () => clearTimeout(t)
  }, [location.pathname])

  return (
    <>
      <div className={`uncover-overlay ${transitionActive ? 'active' : ''}`}></div>
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/who/:role" element={<WhoDetail />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <AppRoutes />
      <Footer />
    </BrowserRouter>
  )
}

export default App
