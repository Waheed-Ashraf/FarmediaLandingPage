import { motion, useScroll, useTransform } from 'framer-motion'
import { Fragment, useRef } from 'react'
import { COMPANY, whatsappLink } from '../data'
import { useI18n } from '../i18n'
import { ArrowRight, Sun, WhatsApp } from './Icons'
import { Counter } from './Counter'

const ORBIT = [
  { id: 'navel-oranges', cls: 'orb--a', delay: 0.5, float: 10 },
  { id: 'prime-grapes', cls: 'orb--b', delay: 0.65, float: 14 },
  { id: 'flame-grapes', cls: 'orb--c', delay: 0.8, float: 12 },
  { id: 'lemon', cls: 'orb--d', delay: 0.95, float: 9 },
]

export function Hero() {
  const { t, lang, products, fullName } = useI18n()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const yMain = useTransform(scrollYProgress, [0, 1], [0, 120])
  const ySide = useTransform(scrollYProgress, [0, 1], [0, -80])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  const month = new Date().getMonth() + 1
  const inSeason = products.filter((p) => p.months.includes(month))
  const seasonalMonths = new Set(products.flatMap((p) => p.months)).size
  const byId = (id: string) => products.find((p) => p.id === id)!

  return (
    <section className="hero" id="top" ref={ref}>
      <div className="hero__bg" aria-hidden>
        <div className="hero__glow hero__glow--1" />
        <div className="hero__glow hero__glow--2" />
        <div className="hero__grid" />
      </div>

      <div className="container hero__inner">
        <motion.div className="hero__copy" style={{ opacity: fade }}>
          <motion.span
            className="eyebrow eyebrow--light"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="pulse" /> {t.hero.eyebrow} · {t.company.location}
          </motion.span>

          <h1 className="hero__title">
            {t.hero.headline.map((w, i) => (
              <Fragment key={`${lang}-${i}`}>
                <span className="word-mask">
                  <motion.span
                    className={i >= t.hero.accentFrom ? 'accent-word' : undefined}
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.9, delay: 0.15 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {w}
                  </motion.span>
                </span>
                {i === t.hero.breakAfter ? <br /> : ' '}
              </Fragment>
            ))}
          </h1>

          <motion.p
            className="hero__lead"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75 }}
          >
            {t.hero.lead(COMPANY.founded)}
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9 }}
          >
            <a href="#products" className="btn btn--accent btn--lg">
              {t.hero.explore} <ArrowRight width={18} height={18} />
            </a>
            <a href={whatsappLink()} target="_blank" rel="noreferrer" className="btn btn--ghost btn--lg">
              <WhatsApp width={18} height={18} /> {t.hero.talk}
            </a>
          </motion.div>

          <motion.dl
            className="hero__stats"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.1 }}
          >
            <div>
              <dt>{t.hero.established}</dt>
              <dd><Counter to={COMPANY.founded} duration={2} /></dd>
            </div>
            <div>
              <dt>{t.hero.products}</dt>
              <dd><Counter to={products.length} suffix="+" /></dd>
            </div>
            <div>
              <dt>{t.hero.months}</dt>
              <dd><Counter to={seasonalMonths} /></dd>
            </div>
          </motion.dl>
        </motion.div>

        <div className="hero__visual">
          <motion.div className="hero__main" style={{ y: yMain }}>
            <motion.div
              className="hero__main-img"
              initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <img src="/images/strawberries.webp" alt={t.hero.mainAlt} />
            </motion.div>
            <svg className="hero__ring" viewBox="0 0 200 200" aria-hidden>
              <defs>
                <path id="ring-path" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" />
              </defs>
              <text>
                <textPath href="#ring-path">{t.hero.ring}</textPath>
              </text>
            </svg>
          </motion.div>

          <motion.div style={{ y: ySide }} className="hero__orbits">
            {ORBIT.map((o) => {
              const p = byId(o.id)
              return (
                <motion.div
                  key={o.id}
                  className={`orb ${o.cls}`}
                  initial={{ opacity: 0, scale: 0.4 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: o.delay, ease: [0.34, 1.56, 0.64, 1] }}
                >
                  <motion.img
                    src={p.image}
                    alt={fullName(p)}
                    animate={{ y: [0, -o.float, 0] }}
                    transition={{ duration: 5 + o.float / 4, repeat: Infinity, ease: 'easeInOut' }}
                  />
                </motion.div>
              )
            })}
          </motion.div>

          {inSeason.length > 0 && (
            <motion.div
              className="season-card"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
            >
              <div className="season-card__head">
                <Sun width={18} height={18} /> {t.hero.inSeason} · {t.monthsLong[month - 1]}
              </div>
              <ul>
                {inSeason.slice(0, 5).map((p) => (
                  <li key={p.id}>
                    <img src={p.image} alt="" />
                    {fullName(p)}
                  </li>
                ))}
              </ul>
              <a href="#seasons">{t.hero.seeCalendar} <ArrowRight width={14} height={14} /></a>
            </motion.div>
          )}
        </div>
      </div>

      <a href="#marquee" className="scroll-cue" aria-label={t.hero.scrollDown}>
        <span />
      </a>
    </section>
  )
}
