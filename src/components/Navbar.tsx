import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useEffect, useState } from 'react'
import { whatsappLink } from '../data'
import { useI18n } from '../i18n'
import { Close, Globe, Menu, WhatsApp } from './Icons'

const LINK_IDS = ['about', 'products', 'seasons', 'process', 'contact'] as const

export function Navbar() {
  const { t, lang, dir, toggleLang } = useI18n()
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  const links = LINK_IDS.map((id) => ({ id, label: t.nav.links[id] }))

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 40))

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    LINK_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <header className={`nav ${scrolled ? 'nav--solid' : ''}`}>
      <div className="container nav__inner">
        <a href="#top" className="brand" aria-label={t.nav.home}>
          <span className="brand__mark">
            <img src="/images/logo.png" alt="" width={40} height={40} />
          </span>
          <span className="brand__text">
            FARMEDIA
            <small>{t.brandSub}</small>
          </span>
        </a>

        <nav className="nav__links" aria-label="Main">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} className={active === l.id ? 'is-active' : ''}>
              {l.label}
              {active === l.id && <motion.span layoutId="nav-dot" className="nav__dot" />}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="lang-switch"
          onClick={toggleLang}
          aria-label={t.lang.switchLabel}
          lang={lang === 'en' ? 'ar' : 'en'}
        >
          <Globe width={17} height={17} />
          <span>{t.lang.switchTo}</span>
        </button>

        <a className="btn btn--accent nav__cta" href={whatsappLink(t.nav.quoteMsg)} target="_blank" rel="noreferrer">
          <WhatsApp width={18} height={18} /> {t.nav.quote}
        </a>

        <button className="nav__toggle" aria-label={open ? t.nav.closeMenu : t.nav.openMenu} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <Close /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            {links.map((l, i) => (
              <motion.a
                key={l.id}
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, x: dir === 'rtl' ? 16 : -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * i + 0.05 }}
              >
                {l.label}
              </motion.a>
            ))}
            <a className="btn btn--accent" href={whatsappLink()} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
              <WhatsApp width={18} height={18} /> {t.nav.chat}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
