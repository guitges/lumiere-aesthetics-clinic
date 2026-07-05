import { images } from '../data/images'
import { useReveal } from '../hooks/useReveal'
import './PromoBanner.css'

export default function PromoBanner() {
  const ref = useReveal()

  return (
    <section className="promo" ref={ref}>
      <div className="container promo__grid">
        <div className="promo__media fade-up">
          <img src={images.promoBridal} alt="Bridal makeup artistry at Lumière" />
        </div>
        <div className="promo__content fade-up fade-up-delay-1">
          <p className="pill-tag">Limited Availability</p>
          <h2>Bridal &amp; Special Occasion Beauty</h2>
          <p>
            Reserve our signature bridal package: a personalized trial session, airbrush makeup
            application and pre-wedding skin prep plan &mdash; so you feel effortlessly radiant on
            the day that matters most.
          </p>
          <a href="#contact" className="btn btn-primary">Reserve Your Trial</a>
        </div>
      </div>
    </section>
  )
}
