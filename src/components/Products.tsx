import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { CATEGORIES, OLIVE_OIL, whatsappLink, type Product } from '../data'
import { useI18n } from '../i18n'
import { ArrowUpRight, Close, Plane, WhatsApp } from './Icons'
import { Reveal } from './Reveal'

type Filter = (typeof CATEGORIES)[number]

/** Product name with its qualifier styled apart: before the name in English, after it in Arabic. */
function ProductTitle({ p }: { p: Pick<Product, 'name' | 'prefix'> }) {
  const { lang } = useI18n()
  if (!p.prefix) return <>{p.name}</>
  return lang === 'ar' ? (
    <>
      {p.name}
      <span> {p.prefix}</span>
    </>
  ) : (
    <>
      <span>{p.prefix} </span>
      {p.name}
    </>
  )
}

export function Products() {
  const { t, products, fullName, categoryLabel } = useI18n()
  const [filter, setFilter] = useState<Filter>('All')
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const list = filter === 'All' ? products : products.filter((p) => p.category === filter)
  // Look the product up by id so an open modal follows a language switch.
  const selected = products.find((p) => p.id === selectedId) ?? null
  const [before, em, after] = t.products.title

  return (
    <section className="section products" id="products">
      <div className="container">
        <div className="section-head">
          <div>
            <Reveal><span className="eyebrow">{t.products.eyebrow}</span></Reveal>
            <Reveal delay={0.05}>
              <h2 className="section-title">
                {before}<em>{em}</em>{after}
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="section-lead">{t.products.lead}</p>
          </Reveal>
        </div>

        <LayoutGroup>
          <div className="filters" role="tablist" aria-label={t.products.filterLabel}>
            {CATEGORIES.map((c) => {
              const count = c === 'All' ? products.length : products.filter((p) => p.category === c).length
              return (
                <button
                  key={c}
                  role="tab"
                  aria-selected={filter === c}
                  className={`filter ${filter === c ? 'is-active' : ''}`}
                  onClick={() => setFilter(c)}
                >
                  {filter === c && (
                    <motion.span layoutId="filter-pill" className="filter__pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                  )}
                  <span className="filter__label">
                    {categoryLabel(c)} <sup>{count}</sup>
                  </span>
                </button>
              )
            })}
          </div>

          <motion.ul layout className="product-grid">
            <AnimatePresence mode="popLayout">
              {list.map((p, i) => (
                <motion.li
                  layout
                  key={p.id}
                  initial={{ opacity: 0, scale: 0.92, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.45, delay: Math.min(i, 8) * 0.03, ease: [0.22, 1, 0.36, 1] }}
                >
                  <button className="product-card" onClick={() => setSelectedId(p.id)} aria-label={t.products.viewDetails(fullName(p))}>
                    <div className="product-card__img">
                      <img src={p.image} alt="" loading="lazy" />
                      <span className="chip">{categoryLabel(p.category)}</span>
                      {p.note && (
                        <span className="chip chip--air" title={p.note}>
                          <Plane width={12} height={12} /> {t.products.air}
                        </span>
                      )}
                    </div>
                    <div className="product-card__body">
                      <h3>
                        <ProductTitle p={p} />
                      </h3>
                      <p>{p.seasonText ?? t.products.noSeason}</p>
                      <span className="product-card__more">
                        {t.products.viewSpecs} <ArrowUpRight width={15} height={15} />
                      </span>
                    </div>
                  </button>
                </motion.li>
              ))}
              {filter === 'All' && (
                <motion.li
                  layout
                  key="olive-oil"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                >
                  <div className="product-card product-card--soon">
                    <div className="product-card__img">
                      <img src={OLIVE_OIL.image} alt="" loading="lazy" />
                      <span className="soon-badge">
                        <span className="soon-spinner" aria-hidden /> {t.products.comingSoon}
                      </span>
                    </div>
                    <div className="product-card__body">
                      <h3>{t.products.oliveOil}</h3>
                      <p>{t.products.oliveOilText}</p>
                    </div>
                  </div>
                </motion.li>
              )}
            </AnimatePresence>
          </motion.ul>
        </LayoutGroup>
      </div>

      <ProductModal product={selected} onClose={() => setSelectedId(null)} />
    </section>
  )
}

function ProductModal({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const { t, fullName, categoryLabel } = useI18n()

  useEffect(() => {
    if (!product) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [product, onClose])

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          className="modal-backdrop"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <button className="modal__close" onClick={onClose} aria-label={t.products.close} autoFocus>
              <Close />
            </button>
            <div className="modal__img">
              <img src={product.image} alt={fullName(product)} />
            </div>
            <div className="modal__body">
              <span className="eyebrow">{categoryLabel(product.category)}</span>
              <h3 id="modal-title" className="modal__title">
                <ProductTitle p={product} />
              </h3>

              {product.months.length > 0 && (
                <div className="mini-cal" aria-label={t.products.season(product.seasonText ?? '')}>
                  <div className="mini-cal__months">
                    {t.monthsLong.map((m, i) => (
                      <motion.span
                        key={i}
                        className={product.months.includes(i + 1) ? 'on' : ''}
                        initial={{ scaleY: 0.2, opacity: 0 }}
                        animate={{ scaleY: 1, opacity: 1 }}
                        transition={{ delay: 0.15 + i * 0.03 }}
                        title={m}
                      >
                        {t.monthsInitial[i]}
                      </motion.span>
                    ))}
                  </div>
                  <p>{product.seasonText}</p>
                </div>
              )}

              <dl className="specs">
                {product.specs.map((s) => (
                  <div key={s.label}>
                    <dt>{s.label}</dt>
                    <dd>{s.value}</dd>
                  </div>
                ))}
                {product.note && (
                  <div>
                    <dt>{t.products.shipping}</dt>
                    <dd className="specs__note"><Plane width={14} height={14} /> {product.note}</dd>
                  </div>
                )}
              </dl>

              <a
                className="btn btn--accent btn--block"
                href={whatsappLink(t.products.quoteMsg(fullName(product)))}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsApp width={18} height={18} /> {t.products.quoteFor(fullName(product))}
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
