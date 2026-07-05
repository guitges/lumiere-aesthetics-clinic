import { useState } from 'react'
import { images } from '../data/images'
import { useReveal } from '../hooks/useReveal'
import './Gallery.css'

const galleryItems = [
  { src: images.galleryFacial, caption: 'Signature Facial', span: 'tall' },
  { src: images.galleryInjectables, caption: 'Injectable Treatments', span: 'normal' },
  { src: images.galleryMassageOil, caption: 'Body Massage', span: 'normal' },
  { src: images.galleryHotStone, caption: 'Hot Stone Therapy', span: 'wide' },
  { src: images.galleryNails, caption: 'Nail & Hand Spa', span: 'normal' },
  { src: images.galleryPedicure, caption: 'Pedicure Ritual', span: 'normal' },
  { src: images.galleryMakeupFlatlay, caption: 'Bridal Makeup Studio', span: 'tall' },
  { src: images.galleryAmbiance, caption: 'Studio Ambiance', span: 'normal' },
]

export default function Gallery() {
  const ref = useReveal()
  const [active, setActive] = useState(null)

  return (
    <section id="gallery" className="section gallery" ref={ref}>
      <div className="container">
        <div className="section-heading section-heading--center fade-up">
          <p className="eyebrow" style={{ justifyContent: 'center', width: '100%' }}>Inside Lumière</p>
          <h2>A glimpse into our studio &amp; treatments</h2>
          <p>Step inside our private suites and see the care behind every appointment.</p>
        </div>

        <div className="gallery__grid">
          {galleryItems.map((item, i) => (
            <button
              key={item.caption}
              type="button"
              className={`gallery__item gallery__item--${item.span} fade-up fade-up-delay-${(i % 4) + 1}`}
              onClick={() => setActive(item)}
            >
              <img src={item.src} alt={item.caption} loading="lazy" />
              <span className="gallery__caption">{item.caption}</span>
            </button>
          ))}
        </div>
      </div>

      {active && (
        <div className="gallery__lightbox" role="dialog" aria-modal="true" onClick={() => setActive(null)}>
          <button className="gallery__lightbox-close" aria-label="Close" onClick={() => setActive(null)}>
            &times;
          </button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={active.src.replace('w=800', 'w=1600')} alt={active.caption} />
            <figcaption>{active.caption}</figcaption>
          </figure>
        </div>
      )}
    </section>
  )
}
