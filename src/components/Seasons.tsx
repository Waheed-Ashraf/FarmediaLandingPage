import { motion } from 'framer-motion'
import { useState } from 'react'
import { type Category } from '../data'
import { useI18n } from '../i18n'
import { Reveal } from './Reveal'

const ORDER: Category[] = ['Citrus', 'Fruits', 'Grapes', 'Vegetables', 'Dates & Nuts']

export function Seasons() {
  const { t, products, fullName, categoryLabel } = useI18n()
  const current = new Date().getMonth() + 1
  const [hoverMonth, setHoverMonth] = useState<number | null>(null)
  const focus = hoverMonth ?? current

  const rows = ORDER.flatMap((c) => products.filter((p) => p.category === c && p.months.length > 0))
  const availableCount = rows.filter((p) => p.months.includes(focus)).length
  const [before, em, after] = t.seasons.title

  return (
    <section className="section seasons" id="seasons">
      <div className="container">
        <div className="section-head">
          <div>
            <Reveal><span className="eyebrow eyebrow--light">{t.seasons.eyebrow}</span></Reveal>
            <Reveal delay={0.05}>
              <h2 className="section-title section-title--light">
                {before}<em>{em}</em>{after}
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="section-lead section-lead--light">
              {t.seasons.lead}{' '}
              <strong className="seasons__count">
                {t.seasons.count(availableCount, t.monthsLong[focus - 1])}
              </strong>
            </p>
          </Reveal>
        </div>

        <Reveal>
          <div className="cal" role="table" aria-label={t.seasons.tableLabel}>
            <div className="cal__row cal__row--head" role="row">
              <span className="cal__name" role="columnheader">{t.seasons.product}</span>
              {t.months.map((m, i) => (
                <span
                  key={i}
                  role="columnheader"
                  data-now={t.seasons.now}
                  className={`cal__month ${i + 1 === focus ? 'is-focus' : ''} ${i + 1 === current ? 'is-now' : ''}`}
                  onMouseEnter={() => setHoverMonth(i + 1)}
                  onMouseLeave={() => setHoverMonth(null)}
                  onClick={() => setHoverMonth(i + 1)}
                >
                  {m}
                </span>
              ))}
            </div>

            {rows.map((p, r) => (
              <div className="cal__row" role="row" key={p.id}>
                <span className="cal__name" role="rowheader">
                  <img src={p.image} alt="" loading="lazy" />
                  {fullName(p)}
                </span>
                {t.months.map((_, i) => {
                  const on = p.months.includes(i + 1)
                  const prevOn = p.months.includes(i === 0 ? 12 : i)
                  const nextOn = p.months.includes(i === 11 ? 1 : i + 2)
                  return (
                    <span
                      key={i}
                      role="cell"
                      aria-label={on ? t.seasons.available(fullName(p), t.monthsLong[i]) : undefined}
                      className={`cal__cell ${i + 1 === focus ? 'is-focus' : ''}`}
                      onMouseEnter={() => setHoverMonth(i + 1)}
                      onMouseLeave={() => setHoverMonth(null)}
                      onClick={() => setHoverMonth(i + 1)}
                    >
                      {on && (
                        <motion.span
                          className={`cal__bar cat-${p.category.split(' ')[0].toLowerCase()} ${prevOn && i !== 0 ? 'join-l' : ''} ${nextOn && i !== 11 ? 'join-r' : ''}`}
                          initial={{ scaleX: 0, opacity: 0 }}
                          whileInView={{ scaleX: 1, opacity: 1 }}
                          viewport={{ once: true, margin: '-40px' }}
                          transition={{ duration: 0.5, delay: r * 0.03 + i * 0.025, ease: [0.22, 1, 0.36, 1] }}
                        />
                      )}
                    </span>
                  )
                })}
              </div>
            ))}
          </div>
        </Reveal>

        <div className="cal__legend">
          {ORDER.map((c) => (
            <span key={c}>
              <i className={`cat-${c.split(' ')[0].toLowerCase()}`} /> {categoryLabel(c)}
            </span>
          ))}
          <span className="cal__legend-note">{t.seasons.note}</span>
        </div>
      </div>
    </section>
  )
}
