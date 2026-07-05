import { useReveal } from '../hooks/useReveal'
import './WhyChooseUs.css'

const items = [
  {
    label: 'FDA-Cleared Devices',
    description: 'Every laser and energy-based device meets rigorous safety standards.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M12 3l7 3.5v5c0 4.5-3 8.2-7 9.5-4-1.3-7-5-7-9.5v-5L12 3z" strokeLinejoin="round" />
        <path d="M9 12.2l2.1 2.1L15.5 10" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: 'Clinical-Grade Hygiene',
    description: 'Hospital-standard sterilization protocols across every treatment suite.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M12 2.5c1.8 2 4.5 3 4.5 6.8 0 3-2 5-4.5 5s-4.5-2-4.5-5C7.5 5.5 10.2 4.5 12 2.5z" strokeLinejoin="round" />
        <path d="M6 21c0-2.8 2.7-5 6-5s6 2.2 6 5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: 'Cruelty-Free Products',
    description: 'Ethically sourced, dermatologist-tested skincare lines used in-house.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M12 20s-7-4.3-7-9.4C5 7.5 7.2 5.5 9.7 6c1 .2 1.8.8 2.3 1.6.5-.8 1.3-1.4 2.3-1.6 2.5-.5 4.7 1.5 4.7 4.6 0 5.1-7 9.4-7 9.4z" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: '5-Star Rated Care',
    description: 'Consistently rated 4.9/5 by clients across 8,000+ appointments.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9L12 3.5z" strokeLinejoin="round" />
      </svg>
    ),
  },
]

export default function WhyChooseUs() {
  const ref = useReveal()

  return (
    <section className="why" ref={ref}>
      <div className="container why__grid">
        {items.map((item, i) => (
          <div key={item.label} className={`why__item fade-up fade-up-delay-${i + 1}`}>
            <span className="why__icon">{item.icon}</span>
            <h4>{item.label}</h4>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
