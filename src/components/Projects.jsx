import { projects } from '../data/portfolio.js'
import SectionHeading from './SectionHeading.jsx'
import Icon from './Icon.jsx'

export default function Projects() {
  return (
    <section id="projects" className="section section--alt">
      <div className="container">
        <SectionHeading eyebrow="Things I've built" title="Projects & Apps" center />
        <p className="section-sub reveal">
          Applications I've designed, built and shipped — more on the way.
        </p>

        <div className="projects__grid">
          {projects.map((p, i) => (
            <article
              className={`project card reveal ${p.featured ? 'project--featured' : ''}`}
              key={p.name}
              style={{ '--d': `${(i % 3) * 0.08}s` }}
            >
              <div className="project__top">
                <span className="project__icon">
                  <Icon name="code" size={20} />
                </span>
                {p.featured && <span className="project__badge">Featured</span>}
              </div>

              <h3>{p.name}</h3>
              <p className="project__desc">{p.description}</p>

              <div className="project__tech">
                {p.tech.map((t) => (
                  <span className="tag tag--sm" key={t}>
                    {t}
                  </span>
                ))}
              </div>

              <div className="project__links">
                {p.links.length > 0 ? (
                  p.links.map((l) => (
                    <a
                      key={l.label}
                      href={l.url}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn--sm btn--ghost"
                    >
                      <Icon name={l.icon || 'external'} size={15} />
                      {l.label}
                    </a>
                  ))
                ) : (
                  <span className="project__internal">Internal / enterprise app</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
