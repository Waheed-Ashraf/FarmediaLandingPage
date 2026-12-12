import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { COMPANY } from '../data'
import { useI18n } from '../i18n'
import { Reveal } from './Reveal'
import { Box, Calendar, Search, Shield } from './Icons'

const ICONS = [Shield, Search, Box, Calendar]

export function About() {
  const { t } = useI18n()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const yBack = useTransform(scrollYProgress, [0, 1], [40, -40])
  const yFront = useTransform(scrollYProgress, [0, 1], [90, -60])
  const [before, em, after] = t.about.title

  return (
    <section className="section about" id="about">
      <div className="container about__grid">
        <div className="about__visual" ref={ref}>
          <motion.div className="about__img about__img--back" style={{ y: yBack }}>
            <img src="/images/mandarin.webp" alt={t.about.backAlt} loading="lazy" />
          </motion.div>
          <motion.div className="about__img about__img--front" style={{ y: yFront }}>
            <img src="/images/pomegranate.webp" alt={t.about.frontAlt} loading="lazy" />
          </motion.div>
          <motion.div
            className="about__badge"
            initial={{ opacity: 0, scale: 0.6, rotate: -12 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 160, damping: 14, delay: 0.3 }}
          >
            <strong>{t.about.est} {COMPANY.founded}</strong>
            <span>{t.company.location}</span>
          </motion.div>
        </div>

        <div className="about__copy">
          <Reveal><span className="eyebrow">{t.about.eyebrow}</span></Reveal>
          <Reveal delay={0.05}>
            <h2 className="section-title">
              {before}<em>{em}</em>{after}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p>{t.about.p1(COMPANY.founded, t.company.location)}</p>
          </Reveal>
          <Reveal delay={0.15}>
            <p>{t.about.p2}</p>
          </Reveal>

          <ul className="values">
            {t.about.values.map((v, i) => {
              const Icon = ICONS[i]
              return (
                <Reveal as="li" key={i} delay={0.1 + i * 0.08} className="value">
                  <span className="value__icon"><Icon /></span>
                  <div>
                    <h3>{v.title}</h3>
                    <p>{v.text}</p>
                  </div>
                </Reveal>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
