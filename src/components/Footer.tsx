import { COMPANY, CATEGORIES, whatsappLink } from '../data'
import { useI18n } from '../i18n'
import { Mail, Pin, WhatsApp } from './Icons'

const LINK_IDS = ['about', 'products', 'seasons', 'process', 'contact'] as const

export function Footer() {
  const { t, categoryLabel } = useI18n()
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <a href="#top" className="brand">
            <span className="brand__mark"><img src="/images/logo.png" alt="" width={40} height={40} /></span>
            <span className="brand__text">
              FARMEDIA
              <small>{t.brandSub}</small>
            </span>
          </a>
          <p>{t.company.tagline}</p>
        </div>

        <div>
          <h4>{t.footer.explore}</h4>
          <ul>
            {LINK_IDS.map((id) => (
              <li key={id}><a href={`#${id}`}>{t.footer.links[id]}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4>{t.footer.products}</h4>
          <ul>
            {CATEGORIES.filter((c) => c !== 'All').map((c) => (
              <li key={c}><a href="#products">{categoryLabel(c)}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4>{t.footer.touch}</h4>
          <ul className="footer__contact">
            <li><Mail width={16} height={16} /><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></li>
            <li><WhatsApp width={16} height={16} /><a href={whatsappLink()} target="_blank" rel="noreferrer" dir="ltr">{COMPANY.whatsappDisplay}</a></li>
            <li><Pin width={16} height={16} /><span>{t.company.location}</span></li>
          </ul>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} FARMEDIA. {t.footer.rights}</span>
        <span>{t.footer.established} {COMPANY.founded} · {t.company.location}</span>
      </div>
    </footer>
  )
}
