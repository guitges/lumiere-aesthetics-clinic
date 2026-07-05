import { images } from '../data/images'
import { useReveal } from '../hooks/useReveal'
import './About.css'

const features = [
  {
    title: 'Board-Certified Specialists',
    description: 'Every treatment is led or supervised by licensed medical professionals.',
  },
  {
    title: 'Medical-Grade Technology',
    description: 'FDA-cleared lasers, injectables and skincare devices, updated every year.',
  },
  {
    title: 'Personalized Treatment Plans',
    description: 'No two skin journeys are alike — we build yours around your goals.',
  },
  {
    title: 'Private, Tranquil Suites',
    description: 'Every room is designed for calm, comfort and complete discretion.',
  },
]

export default function About() {
  const ref = useReveal()

  return (
    <section id="about" className="section about" ref={ref}>
      <div className="container about__grid">
        <div className="about__media fade-up">
          <img src={images.aboutTreatmentRoom} alt="Modern treatment suite at Lumière" className="about__img about__img--main" />
          <img src={images.aboutAmbiance} alt="Spa ambiance with candles and towels" className="about__img about__img--accent" />
          <div className="about__badge">
            <span className="about__badge-value">15</span>
            <span className="about__badge-label">Years of<br />Excellence</span>
          </div>
        </div>

        <div className="about__content">
          <p className="eyebrow fade-up">About Lumière</p>
          <h2 className="fade-up fade-up-delay-1">
            Where clinical expertise meets unhurried, luxurious care
          </h2>
          <p className="about__lead fade-up fade-up-delay-2">
            Founded by Dr. Elena Marsh, Lumière Aesthetics &amp; Skin Clinic was built on a simple
            belief: results-driven medical aesthetics shouldn&rsquo;t feel clinical. Our boutique
            studio pairs advanced dermatology with the warmth of a private spa, so you leave every
            visit looking &mdash; and feeling &mdash; renewed.
          </p>

          <div className="about__features">
            {features.map((feature, i) => (
              <div key={feature.title} className={`about__feature fade-up fade-up-delay-${Math.min(i + 1, 4)}`}>
                <span className="about__feature-index">0{i + 1}</span>
                <div>
                  <h4>{feature.title}</h4>
                  <p>{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
