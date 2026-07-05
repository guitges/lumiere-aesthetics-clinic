import { testimonials } from '../data/testimonials'
import { useReveal } from '../hooks/useReveal'
import './Testimonials.css'

function Stars({ count }) {
  return (
    <div className="testimonial-card__stars" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" fill={i < count ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.2">
          <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9L12 3.5z" strokeLinejoin="round" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const ref = useReveal()

  return (
    <section id="testimonials" className="section testimonials" ref={ref}>
      <div className="container">
        <div className="section-heading section-heading--center fade-up">
          <p className="eyebrow" style={{ justifyContent: 'center', width: '100%' }}>Client Stories</p>
          <h2>Loved by clients, trusted by professionals</h2>
          <p>A few words from the people we&rsquo;ve had the privilege of treating.</p>
        </div>

        <div className="testimonials__grid">
          {testimonials.map((t, i) => (
            <article key={t.id} className={`testimonial-card fade-up fade-up-delay-${i + 1}`}>
              <Stars count={t.rating} />
              <p className="testimonial-card__quote">&ldquo;{t.quote}&rdquo;</p>
              <div className="testimonial-card__author">
                <img src={t.image} alt={t.name} />
                <div>
                  <span className="testimonial-card__name">{t.name}</span>
                  <span className="testimonial-card__treatment">{t.treatment}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
