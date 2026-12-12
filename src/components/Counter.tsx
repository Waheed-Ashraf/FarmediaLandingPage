import { animate, useInView } from 'framer-motion'
import { useEffect, useRef } from 'react'

export function Counter({ to, duration = 1.6, suffix = '' }: { to: number; duration?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView || !ref.current) return
    const node = ref.current
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        node.textContent = Math.round(v).toString() + suffix
      },
    })
    return () => controls.stop()
  }, [inView, to, duration, suffix])

  return <span ref={ref}>0{suffix}</span>
}
