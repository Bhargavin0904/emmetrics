import React from 'react'
import './Testimonials.css'
import { Box, Card, CardContent, Typography } from '@mui/material'
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos'
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos' 
import img1 from '../assets/image 1.jpg'
import img2 from '../assets/image 2.jpg'
import img3 from '../assets/image3.jpg'

const TESTIMONIALS = [
  {
    quote:
      'With Emmetrics, our project costs are visible every day. Site teams update measurements once, and finance gets accurate numbers instantly.',
    name: 'Dora Bridges',
    role: 'Project Manager, Skyline Constructions',
    img: img1,
  },
  {
    quote:
      'Material tracking and purchase approvals are now in one place. We cut procurement follow‑up time by more than half across all projects.',
    name: 'Samuel Lee',
    role: 'Head of Operations, UrbanBuild Infra',
    img: img2,
  },
  {
    quote:
      'The dashboards and reports give us clean expense trends, GST‑ready summaries, and faster month‑end closing with fewer manual sheets.',
    name: 'Priya Kumar',
    role: 'Finance Lead, Velvizhi Construction',
    img: img3,
  },
]

function Testimonials() {
  const [index, setIndex] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const length = TESTIMONIALS.length

  React.useEffect(() => {
    if (paused) return
    const t = setInterval(() => setIndex((i) => (i + 1) % length), 5000)
    return () => clearInterval(t)
  }, [paused, length])

  const go = (dir) => {
    setIndex((i) => (i + dir + length) % length)
  }

  return (
    <Box
      className="testimonials-panel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="testimonials-inner">
        <button className="testi-arrow left" aria-label="Previous testimonial" onClick={() => go(-1)}>
          <ArrowBackIosIcon />
        </button>

        <Card className="testi-card" role="group" aria-roledescription="carousel" aria-label="Testimonials carousel">
          <CardContent>
            <Typography component="blockquote" variant="body1" className="testi-quote">
              “{TESTIMONIALS[index].quote}”
            </Typography>

            <div className="testi-profile">
              <img src={TESTIMONIALS[index].img} alt={TESTIMONIALS[index].name} />
              <div>
                <Typography className="testi-role">{TESTIMONIALS[index].role}</Typography>
                <Typography className="testi-name">{TESTIMONIALS[index].name}</Typography>
              </div>
            </div>
          </CardContent>
        </Card>

        <button className="testi-arrow right" aria-label="Next testimonial" onClick={() => go(1)}>
          <ArrowForwardIosIcon />
        </button>
      </div>

      <div className="testi-dots" role="tablist" aria-label="Testimonial pages">
        {TESTIMONIALS.map((_, i) => (
          <button
            key={i}
            className={`testi-dot ${i === index ? 'active' : ''}`}
            onClick={() => setIndex(i)}
            aria-pressed={i === index}
            aria-label={`Show testimonial ${i + 1}`}
          />
        ))}
      </div>
    </Box>
  )
}

export default Testimonials
