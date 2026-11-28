import { experience } from '../data/portfolio.js'
import SectionHeading from './SectionHeading.jsx'
import Icon from './Icon.jsx'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeading eyebrow="Where I've worked" title="Experience" />

        <div className="timeline">
          {experience.map((job, i) => (
            <article className="timeline__item reveal" key={job.role} style={{ '--d': `${i * 0.1}s` }}>
              <div className="timeline__marker">
                <Icon name="briefcase" size={16} />
              </div>
              <div className="timeline__card card">
                <div className="timeline__head">
                  <div>
                    <h3>{job.role}</h3>
                    <span className="timeline__company">{job.company}</span>
                  </div>
                  <span className="timeline__period">{job.period}</span>
                </div>
                <ul>
                  {job.points.map((pt, j) => (
                    <li key={j}>{pt}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
