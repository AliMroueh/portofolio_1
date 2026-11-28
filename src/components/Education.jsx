import { education, certifications } from '../data/portfolio.js'
import SectionHeading from './SectionHeading.jsx'
import Icon from './Icon.jsx'

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHeading eyebrow="My background" title="Education & Certifications" />

        <div className="edu__grid">
          <div>
            <h3 className="edu__col-title reveal">
              <Icon name="cap" size={20} /> Education
            </h3>
            <div className="edu__list">
              {education.map((e, i) => (
                <div className="edu__item card reveal" key={e.degree} style={{ '--d': `${i * 0.08}s` }}>
                  <span className="edu__period">{e.period}</span>
                  <h4>{e.degree}</h4>
                  <p>
                    {e.school} · {e.location}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="edu__col-title reveal">
              <Icon name="award" size={20} /> Certifications
            </h3>
            <div className="edu__list">
              {certifications.map((c, i) => (
                <div className="edu__item card reveal" key={c.name + c.issuer} style={{ '--d': `${i * 0.08}s` }}>
                  <span className="edu__period">{c.period}</span>
                  <h4>{c.name}</h4>
                  <p>{c.issuer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
