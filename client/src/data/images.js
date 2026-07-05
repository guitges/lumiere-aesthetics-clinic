// Curated Unsplash photos (free to use under the Unsplash License, unsplash.com/license).
// Each id below was fetched and visually verified to match its label before being wired in.
const unsplash = (id, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`

export const images = {
  // Hero
  heroFacial: unsplash('1552693673-1bf958298935', 1600), // esthetician performing a facial treatment
  heroSpaLounge: unsplash('1560750588-73207b1ef5b8', 1600), // luxury outdoor spa lounge with plunge pool

  // About
  aboutTreatmentRoom: unsplash('1629909613654-28e377c37b09', 1200), // modern aesthetic treatment room
  aboutAmbiance: unsplash('1620733723572-11c53f73a416', 900), // reed diffuser, candles, rolled towels

  // Services
  serviceFacial: unsplash('1552693673-1bf958298935', 900),
  serviceInjectables: unsplash('1512290923902-8a9f81dc236c', 900), // injectable treatment close-up
  serviceLaser: unsplash('1629909613654-28e377c37b09', 900),
  serviceBody: unsplash('1544161515-4ab6ce6db874', 900), // hands pouring massage oil on back
  serviceNails: unsplash('1522337660859-02fbefca4702', 900), // manicure, painting nails
  serviceBridal: unsplash('1487412947147-5cebf100ffc2', 900), // makeup artist applying lip color

  // Gallery
  galleryFacial: unsplash('1552693673-1bf958298935', 800),
  galleryInjectables: unsplash('1512290923902-8a9f81dc236c', 800),
  galleryMassageOil: unsplash('1544161515-4ab6ce6db874', 800),
  galleryNails: unsplash('1522337660859-02fbefca4702', 800),
  galleryHotStone: unsplash('1600334129128-685c5582fd35', 800), // hot stone massage with orchids
  galleryPedicure: unsplash('1519415510236-718bdfcd89c8', 800), // feet in water with tropical flowers
  galleryMakeupFlatlay: unsplash('1571875257727-256c39da42af', 800), // makeup flatlay with pink flowers
  galleryAmbiance: unsplash('1620733723572-11c53f73a416', 800),

  // Team
  teamDirector: unsplash('1559839734-2b71ea197ec2', 700), // female doctor, white coat
  teamNurse: unsplash('1622253692010-333f2da6031d', 700), // male nurse, blue scrubs, stethoscope
  teamEsthetician: unsplash('1580489944761-15a19d654956', 700), // woman, warm smile, plain background

  // Testimonials (client avatars)
  testimonial1: unsplash('1531123897727-8f129e1688ce', 300),
  testimonial2: unsplash('1524504388940-b1c1722653e1', 300),
  testimonial3: unsplash('1544005313-94ddf0286df2', 300),

  // Decorative / accents
  ctaBackground: unsplash('1631730359585-38a4935cbec4', 1600), // amber glass bottles, moody dark background
  promoBridal: unsplash('1616683693504-3ea7e9ad6fec', 1200), // editorial portrait, bold red lip
  dividerMassage: unsplash('1591343395082-e120087004b4', 1600), // black & white artistic massage photo
  productFlatlay: unsplash('1540555700478-4be289fbecef', 900), // pump bottle, towel, pink tulips
}
