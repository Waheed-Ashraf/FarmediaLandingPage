import { AnimatePresence, MotionConfig, motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion'
import { useState } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { WhatsApp } from './components/Icons'
import { Marquee } from './components/Marquee'
import { Navbar } from './components/Navbar'
import { Process } from './components/Process'
import { Products } from './components/Products'
import { Seasons } from './components/Seasons'
import { whatsappLink } from './data'
import { useI18n } from './i18n'

export default function App() {
  const { t } = useI18n()
  const { scrollYProgress, scrollY } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })
  const [showFab, setShowFab] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => setShowFab(y > 600))

  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="progress" style={{ scaleX: progress }} />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Products />
        <Seasons />
        <Process />
        <Contact />
      </main>
      <Footer />

      <AnimatePresence>
        {showFab && (
          <motion.a
            className="fab"
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            aria-label={t.nav.fab}
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
          >
            <WhatsApp width={28} height={28} />
          </motion.a>
        )}
      </AnimatePresence>
    </MotionConfig>
  )
}
