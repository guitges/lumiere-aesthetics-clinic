import './Footer.css'

const columns = [
  {
    title: 'Explore',
    links: [
      { label: 'About Us', href: '#about' },
      { label: 'Treatments', href: '#services' },
      { label: 'Gallery', href: '#gallery' },
      { label: 'Our Team', href: '#team' },
    ],
  },
  {
    title: 'Treatments',
    links: [
      { label: 'Signature Facials', href: '#services' },
      { label: 'Injectables & Fillers', href: '#services' },
      { label: 'Laser & Resurfacing', href: '#services' },
      { label: 'Bridal Makeup Artistry', href: '#services' },
    ],
  },
]

const socials = [
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'Facebook', href: 'https://facebook.com' },
  { label: 'TikTok', href: 'https://tiktok.com' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__top">
        <div className="footer__brand">
          <a href="#home" className="footer__logo">Lumi&egrave;re</a>
          <p>
            Boutique medical aesthetics in the heart of San Francisco &mdash; where expert care
            meets unhurried, luxurious calm.
          </p>
          <div className="footer__socials">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title} className="footer__col">
            <h4>{col.title}</h4>
            <ul>
              {col.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="footer__col">
          <h4>Newsletter</h4>
          <p className="footer__newsletter-copy">Skincare tips &amp; seasonal offers, once a month.</p>
          <form className="footer__newsletter" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Your email" required />
            <button type="submit" className="btn btn-light">Join</button>
          </form>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>&copy; {new Date().getFullYear()} Lumi&egrave;re Aesthetics &amp; Skin Clinic. All rights reserved.</span>
        <span className="footer__credit">Portfolio project &mdash; built with React &amp; Node.js</span>
      </div>
    </footer>
  )
}
