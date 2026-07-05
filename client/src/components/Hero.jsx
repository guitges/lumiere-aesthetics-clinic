import { images } from '../data/images'
import { useReveal } from '../hooks/useReveal'
import './Hero.css'

const stats = [
  { value: '15+', label: 'Years of experience' },
  { value: '8,400+', label: 'Treatments performed' },
  { value: '4.9/5', label: 'Average client rating' },
]

export default function Hero() {
  const ref = useReveal()

  return (
    <section id="home" className="hero" ref={ref}>
      <div className="hero__bg" style={{ backgroundImage: `url(${images.heroFacial})` }} />
      <div className="hero__overlay" />

      <div className="container hero__content">
        <p className="eyebrow eyebrow--light fade-up">Boutique Medical Aesthetics</p>
        <h1 className="hero__title fade-up fade-up-delay-1">
          Reveal your most radiant, confident skin
        </h1>
        <p className="hero__subtitle fade-up fade-up-delay-2">
          Lumi&egrave;re blends board-certified medical expertise with a calm, luxurious
          setting &mdash; so every facial, injectable and laser treatment feels as good as it looks.
        </p>

        <div className="hero__cta fade-up fade-up-delay-3">
          <a href="#contact" className="btn btn-accent">
            Book a Consultation
          </a>
          <a href="#services" className="btn btn-outline btn-outline--hero">
            Explore Treatments
          </a>
        </div>

        <div className="hero__stats fade-up fade-up-delay-4">
          {stats.map((stat) => (
            <div key={stat.label} className="hero__stat">
              <span className="hero__stat-value">{stat.value}</span>
              <span className="hero__stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="hero__scroll-cue">
        <span />
      </div>
    </section>
  )
}
