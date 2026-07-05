import { team } from '../data/team'
import { useReveal } from '../hooks/useReveal'
import './Team.css'

export default function Team() {
  const ref = useReveal()

  return (
    <section id="team" className="section section--alt team" ref={ref}>
      <div className="container">
        <div className="section-heading section-heading--center fade-up">
          <p className="eyebrow" style={{ justifyContent: 'center', width: '100%' }}>Meet the Team</p>
          <h2>Specialists you can trust with your skin</h2>
          <p>Licensed, continually trained, and genuinely invested in your results.</p>
        </div>

        <div className="team__grid">
          {team.map((member, i) => (
            <article key={member.id} className={`team-card fade-up fade-up-delay-${i + 1}`}>
              <div className="team-card__media">
                <img src={member.image} alt={member.name} loading="lazy" />
              </div>
              <h3>{member.name}</h3>
              <span className="team-card__role">{member.role}</span>
              <p>{member.bio}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
