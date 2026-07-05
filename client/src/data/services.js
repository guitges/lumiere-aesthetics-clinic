import { images } from './images'

export const services = [
  {
    id: 'signature-facials',
    name: 'Signature Facials',
    tagline: 'Deep-cleanse & glow',
    description:
      'Custom dermaplaning, hydra-infusion and enzyme facials tailored to your skin type, finished with LED light therapy.',
    price: 'From $120',
    duration: '60 min',
    image: images.serviceFacial,
  },
  {
    id: 'injectables-fillers',
    name: 'Injectables & Fillers',
    tagline: 'Smooth, sculpt, refresh',
    description:
      'Anti-wrinkle injections, dermal fillers and lip enhancement administered by licensed medical aestheticians.',
    price: 'From $250',
    duration: '30–45 min',
    image: images.serviceInjectables,
  },
  {
    id: 'laser-resurfacing',
    name: 'Laser & Skin Resurfacing',
    tagline: 'Renew from within',
    description:
      'Medical-grade laser treatments for pigmentation, scarring and skin tightening in our fully equipped procedure suite.',
    price: 'From $180',
    duration: '45 min',
    image: images.serviceLaser,
  },
  {
    id: 'body-contouring',
    name: 'Body Contouring & Massage',
    tagline: 'Sculpt & unwind',
    description:
      'Therapeutic massage, lymphatic drainage and non-invasive contouring for full-body relaxation and results.',
    price: 'From $140',
    duration: '75 min',
    image: images.serviceBody,
  },
  {
    id: 'nail-hand-spa',
    name: 'Nail & Hand Spa',
    tagline: 'Polished perfection',
    description:
      'Classic and gel manicures, paraffin treatments and hand massages in a relaxed boutique setting.',
    price: 'From $55',
    duration: '45 min',
    image: images.serviceNails,
  },
  {
    id: 'bridal-makeup',
    name: 'Bridal & Makeup Artistry',
    tagline: 'Camera-ready radiance',
    description:
      'Trial sessions, airbrush makeup and skin prep packages designed for weddings and special occasions.',
    price: 'From $200',
    duration: '90 min',
    image: images.serviceBridal,
  },
]
