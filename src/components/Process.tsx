import { motion, useScroll, useSpring } from 'framer-motion'
import { useRef } from 'react'
import { useI18n } from '../i18n'
import { Reveal } from './Reveal'
import { Box, Plane, Search, Shield, Ship } from './Icons'

const ICONS = [Search, Shield, Box, Ship]

export function Process() {
  const { t } = useI18n()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  const [before, em, after] = t.process.title

  return (
    <section className="section process" id="process">
      <div className="container">
        <div className="section-head section-head--center">
          <Reveal><span className="eyebrow">{t.process.eyebrow}</span></Reveal>
          <Reveal delay={0.05}>
            <h2 className="section-title">
              {before}<em>{em}</em>{after}
            </h2>
          </Reveal>
        </div>

        <div className="steps-wrap" ref={ref}>
          <div className="steps__line" aria-hidden>
            <motion.span style={{ scaleX: progress }} className="steps__line-h" />
            <motion.span style={{ scaleY: progress }} className="steps__line-v" />
          </div>
          <ol className="steps">
            {t.process.steps.map((s, i) => {
              const Icon = ICONS[i]
              return (
                <Reveal as="li" key={i} delay={i * 0.12} className="step">
                  <span className="step__num">0{i + 1}</span>
                  <span className="step__icon">
                    <Icon />
                    {i === 3 && <Plane width={16} height={16} className="step__icon-sub" />}
                  </span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </Reveal>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
