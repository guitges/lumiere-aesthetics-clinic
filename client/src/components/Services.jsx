import { services } from '../data/services'
import { useReveal } from '../hooks/useReveal'
import './Services.css'

export default function Services() {
  const ref = useReveal()

  return (
    <section id="services" className="section section--alt services" ref={ref}>
      <div className="container">
        <div className="section-heading section-heading--center fade-up">
          <p className="eyebrow" style={{ justifyContent: 'center', width: '100%' }}>Our Treatments</p>
          <h2>Signature services, tailored to your skin &amp; goals</h2>
          <p>
            From first consultation to final glow-up, every treatment is customized by our
            in-house specialists using medical-grade products and technology.
          </p>
        </div>

        <div className="services__grid">
          {services.map((service, i) => (
            <article key={service.id} className={`service-card fade-up fade-up-delay-${(i % 3) + 1}`}>
              <div className="service-card__media">
                <img src={service.image} alt={service.name} loading="lazy" />
                <span className="service-card__price">{service.price}</span>
              </div>
              <div className="service-card__body">
                <span className="service-card__tagline">{service.tagline}</span>
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                <div className="service-card__footer">
                  <span>{service.duration}</span>
                  <a href="#contact">Book now &rarr;</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
