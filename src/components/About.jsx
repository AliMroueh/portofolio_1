import { about, languages } from '../data/portfolio.js'
import SectionHeading from './SectionHeading.jsx'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading eyebrow="Who I am" title={about.heading} />

        <div className="about__grid">
          <div className="about__text reveal">
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}

            <div className="about__langs">
              <h4>Languages</h4>
              {languages.map((l) => (
                <div className="lang" key={l.name}>
                  <div className="lang__top">
                    <span>{l.name}</span>
                    <span className="lang__level">{l.level}</span>
                  </div>
                  <div className="lang__bar">
                    <span style={{ width: `${l.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="about__stats reveal" style={{ '--d': '0.15s' }}>
            {about.stats.map((s) => (
              <div className="stat card" key={s.label}>
                <span className="stat__value grad-text">{s.value}</span>
                <span className="stat__label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
