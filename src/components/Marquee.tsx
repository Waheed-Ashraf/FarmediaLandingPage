import { useI18n } from '../i18n'
import { Leaf } from './Icons'

export function Marquee() {
  const { t, products, fullName } = useI18n()
  const names = products.map(fullName)
  const row = [...names, ...names]
  return (
    <div className="marquee" id="marquee" aria-label={t.marquee}>
      <div className="marquee__track">
        {row.map((n, i) => (
          <span key={i} className="marquee__item" aria-hidden={i >= names.length}>
            {n}
            <Leaf width={18} height={18} />
          </span>
        ))}
      </div>
    </div>
  )
}
