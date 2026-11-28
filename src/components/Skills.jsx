import { skills } from '../data/portfolio.js'
import SectionHeading from './SectionHeading.jsx'
import Icon from './Icon.jsx'

const icons = ['code', 'briefcase', 'globe', 'award']

export default function Skills() {
  return (
    <section id="skills" className="section section--alt">
      <div className="container">
        <SectionHeading eyebrow="What I use" title="Skills & Tools" center />

        <div className="skills__grid">
          {skills.map((group, i) => (
            <div className="skill-card card reveal" key={group.category} style={{ '--d': `${i * 0.08}s` }}>
              <div className="skill-card__head">
                <span className="skill-card__icon">
                  <Icon name={icons[i % icons.length]} size={18} />
                </span>
                <h3>{group.category}</h3>
              </div>
              <div className="skill-card__tags">
                {group.items.map((item) => (
                  <span className="tag" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
