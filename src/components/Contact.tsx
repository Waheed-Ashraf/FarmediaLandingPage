import { motion } from 'framer-motion'
import { useState, type FormEvent } from 'react'
import { COMPANY, whatsappLink } from '../data'
import { useI18n } from '../i18n'
import { Mail, Pin, User, WhatsApp } from './Icons'
import { Reveal } from './Reveal'

interface Form {
  name: string
  company: string
  country: string
  product: string
  message: string
}

const EMPTY: Form = { name: '', company: '', country: '', product: '', message: '' }

export function Contact() {
  const { t, products, fullName } = useI18n()
  const c = t.contact
  const [form, setForm] = useState<Form>(EMPTY)
  const [hasError, setHasError] = useState(false)

  const set = (k: keyof Form) => (e: { target: { value: string } }) => setForm({ ...form, [k]: e.target.value })

  const productLabel = () => {
    const p = products.find((x) => x.id === form.product)
    return p ? fullName(p) : c.several
  }

  const compose = () => {
    const lines = [c.msg.hello, '', `${c.msg.name}: ${form.name.trim()}`]
    if (form.company.trim()) lines.push(`${c.msg.company}: ${form.company.trim()}`)
    if (form.country.trim()) lines.push(`${c.msg.country}: ${form.country.trim()}`)
    lines.push(`${c.msg.product}: ${productLabel()}`)
    if (form.message.trim()) lines.push('', form.message.trim())
    return lines.join('\n')
  }

  const validate = () => {
    const ok = Boolean(form.name.trim() && form.product)
    setHasError(!ok)
    return ok
  }

  const sendWhatsApp = (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    window.open(whatsappLink(compose()), '_blank', 'noopener')
  }

  const sendEmail = () => {
    if (!validate()) return
    const subject = `${c.msg.subject}: ${productLabel()}${form.company ? ` (${form.company})` : ''}`
    window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(compose())}`
  }

  const [before, em, after] = c.title

  return (
    <section className="section contact" id="contact">
      <div className="container contact__grid">
        <div className="contact__info">
          <Reveal><span className="eyebrow eyebrow--light">{c.eyebrow}</span></Reveal>
          <Reveal delay={0.05}>
            <h2 className="section-title section-title--light">
              {before}<em>{em}</em>{after}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="contact__lead">{c.lead}</p>
          </Reveal>

          <ul className="contact__list">
            <Reveal as="li" delay={0.15}>
              <span className="contact__icon"><User /></span>
              <div>
                <small>{t.company.role}</small>
                <strong>{t.company.owner}</strong>
              </div>
            </Reveal>
            <Reveal as="li" delay={0.2}>
              <span className="contact__icon"><Mail /></span>
              <div>
                <small>{c.email}</small>
                <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
              </div>
            </Reveal>
            <Reveal as="li" delay={0.25}>
              <span className="contact__icon contact__icon--wa"><WhatsApp /></span>
              <div>
                <small>{c.whatsapp}</small>
                <a href={whatsappLink()} target="_blank" rel="noreferrer" dir="ltr">{COMPANY.whatsappDisplay}</a>
              </div>
            </Reveal>
            <Reveal as="li" delay={0.3}>
              <span className="contact__icon"><Pin /></span>
              <div>
                <small>{c.location}</small>
                <strong>{t.company.location}</strong>
              </div>
            </Reveal>
          </ul>
        </div>

        <Reveal delay={0.1}>
          <form className="inquiry" onSubmit={sendWhatsApp} noValidate>
            <h3>{c.formTitle}</h3>
            <div className="inquiry__row">
              <label>
                <span>{c.name}</span>
                <input value={form.name} onChange={set('name')} autoComplete="name" required />
              </label>
              <label>
                <span>{c.company}</span>
                <input value={form.company} onChange={set('company')} autoComplete="organization" />
              </label>
            </div>
            <div className="inquiry__row">
              <label>
                <span>{c.country}</span>
                <input value={form.country} onChange={set('country')} autoComplete="country-name" />
              </label>
              <label>
                <span>{c.product}</span>
                <select value={form.product} onChange={set('product')} required>
                  <option value="" disabled>{c.choose}</option>
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>{fullName(p)}</option>
                  ))}
                  <option value="several">{c.several}</option>
                </select>
              </label>
            </div>
            <label>
              <span>{c.details}</span>
              <textarea rows={4} value={form.message} onChange={set('message')} placeholder={c.detailsPlaceholder} />
            </label>

            {hasError && (
              <motion.p className="inquiry__error" role="alert" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}>
                {c.error}
              </motion.p>
            )}

            <div className="inquiry__actions">
              <button type="submit" className="btn btn--accent btn--lg">
                <WhatsApp width={18} height={18} /> {c.sendWhatsApp}
              </button>
              <button type="button" className="btn btn--outline btn--lg" onClick={sendEmail}>
                <Mail width={18} height={18} /> {c.sendEmail}
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
