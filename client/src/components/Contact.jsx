import { useState } from 'react'
import { services } from '../data/services'
import { images } from '../data/images'
import { WHATSAPP_NUMBER, CLINIC_NAME, buildWhatsAppLink } from '../data/config'
import { useReveal } from '../hooks/useReveal'
import './Contact.css'

const initialForm = {
  name: '',
  phone: '',
  service: services[0]?.id ?? '',
  date: '',
  message: '',
}

const infoItems = [
  {
    label: 'Visit Us',
    value: '128 Bloom Street, Suite 4, San Francisco, CA 94110',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M12 21s7-6.2 7-11.6A7 7 0 105 9.4C5 14.8 12 21 12 21z" strokeLinejoin="round" />
        <circle cx="12" cy="9.4" r="2.4" />
      </svg>
    ),
  },
  {
    label: 'Chat on WhatsApp',
    value: '+1 415 555 0100',
    href: buildWhatsAppLink(`Hi ${CLINIC_NAME}! I'd like to know more about your treatments.`),
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M6.5 3.5c1 0 2.7 2.4 2.7 3.5 0 1-1.5 1.7-1.5 2.7 0 1.9 2.7 4.6 4.6 6.5s2.7 1.5 3.7 1.5c1 0 3.5-1.5 4.5-.5.9.9 2.5 3 .8 4.6-1.1 1-2.9 1.7-4.6 1.2-3.3-1-7.1-3.6-9.9-6.4S1.9 10.7 1 7.4C.5 5.7 1.2 3.9 2.2 2.8c1.6-1.7 3.3-.1 4.3.7z" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: 'Hours',
    value: 'Mon–Fri 9am–7pm · Sat 10am–4pm',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5V12l3 2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: 'Email',
    value: 'hello@lumiereclinic.example',
    href: 'mailto:hello@lumiereclinic.example',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
        <rect x="3" y="5.5" width="18" height="13" rx="2" />
        <path d="M4 7l8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
]

function formatWhatsAppMessage(form) {
  const service = services.find((s) => s.id === form.service)
  const lines = [
    `Hi ${CLINIC_NAME}! I'd like to book a consultation.`,
    `Name: ${form.name}`,
    `Phone: ${form.phone}`,
    `Service: ${service ? service.name : form.service}`,
  ]
  if (form.date) lines.push(`Preferred Date: ${form.date}`)
  if (form.message.trim()) lines.push(`Message: ${form.message.trim()}`)
  return lines.join('\n')
}

export default function Contact() {
  const ref = useReveal()
  const [form, setForm] = useState(initialForm)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const link = buildWhatsAppLink(formatWhatsAppMessage(form))
    window.open(link, '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="contact" className="contact" ref={ref}>
      <div className="contact__banner" style={{ backgroundImage: `url(${images.ctaBackground})` }}>
        <div className="contact__banner-overlay" />
        <div className="container contact__banner-content fade-up">
          <p className="eyebrow eyebrow--light">Ready When You Are</p>
          <h2>Begin your journey to radiant, confident skin</h2>
        </div>
      </div>

      <div className="container contact__grid">
        <div className="contact__info fade-up">
          <h3>Book Your Consultation</h3>
          <p className="contact__info-lead">
            Fill in a few details and we&rsquo;ll open WhatsApp with your message ready to send
            &mdash; our care team typically replies within the hour.
          </p>

          <ul className="contact__info-list">
            {infoItems.map((item) => (
              <li key={item.label}>
                <span className="contact__info-icon">{item.icon}</span>
                <div>
                  <span className="contact__info-label">{item.label}</span>
                  {item.href ? (
                    <a className="contact__info-value contact__info-link" href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                      {item.value}
                    </a>
                  ) : (
                    <span className="contact__info-value">{item.value}</span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <form className="contact__form fade-up fade-up-delay-1" onSubmit={handleSubmit}>
          <label>
            Full Name
            <input type="text" name="name" required value={form.name} onChange={handleChange} placeholder="Jane Doe" />
          </label>

          <div className="contact__form-row">
            <label>
              Phone
              <input type="tel" name="phone" required value={form.phone} onChange={handleChange} placeholder="(415) 555-0100" />
            </label>
            <label>
              Preferred Date
              <input type="date" name="date" value={form.date} onChange={handleChange} />
            </label>
          </div>

          <label>
            Service
            <select name="service" value={form.service} onChange={handleChange}>
              {services.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </label>

          <label>
            Message <span className="contact__optional">(optional)</span>
            <textarea name="message" rows="4" value={form.message} onChange={handleChange} placeholder="Tell us about your skin goals or any questions..." />
          </label>

          <button type="submit" className="btn btn-accent contact__submit">
            Continue on WhatsApp
          </button>
        </form>
      </div>
    </section>
  )
}
