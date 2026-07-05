import { useState } from 'react'
import { services } from '../data/services'
import { images } from '../data/images'
import { useReveal } from '../hooks/useReveal'
import './Contact.css'

const initialForm = {
  name: '',
  email: '',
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
    label: 'Call Us',
    value: '(415) 555-0198',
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
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
        <rect x="3" y="5.5" width="18" height="13" rx="2" />
        <path d="M4 7l8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
]

export default function Contact() {
  const ref = useReveal()
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState({ state: 'idle', message: '' })

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus({ state: 'loading', message: '' })

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Something went wrong. Please try again.')
      }

      setStatus({ state: 'success', message: data.message })
      setForm(initialForm)
    } catch (err) {
      setStatus({ state: 'error', message: err.message })
    }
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
            Tell us a little about what you&rsquo;re looking for and our care team will confirm
            your appointment within one business day.
          </p>

          <ul className="contact__info-list">
            {infoItems.map((item) => (
              <li key={item.label}>
                <span className="contact__info-icon">{item.icon}</span>
                <div>
                  <span className="contact__info-label">{item.label}</span>
                  <span className="contact__info-value">{item.value}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <form className="contact__form fade-up fade-up-delay-1" onSubmit={handleSubmit}>
          <div className="contact__form-row">
            <label>
              Full Name
              <input type="text" name="name" required value={form.name} onChange={handleChange} placeholder="Jane Doe" />
            </label>
            <label>
              Email
              <input type="email" name="email" required value={form.email} onChange={handleChange} placeholder="jane@email.com" />
            </label>
          </div>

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

          <button type="submit" className="btn btn-accent contact__submit" disabled={status.state === 'loading'}>
            {status.state === 'loading' ? 'Sending...' : 'Request Appointment'}
          </button>

          {status.state === 'success' && <p className="contact__status contact__status--success">{status.message}</p>}
          {status.state === 'error' && <p className="contact__status contact__status--error">{status.message}</p>}
        </form>
      </div>
    </section>
  )
}
