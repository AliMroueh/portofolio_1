import { profile } from '../data/portfolio.js'
import Icon from './Icon.jsx'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__glow hero__glow--1" />
      <div className="hero__glow hero__glow--2" />
      <div className="hero__grid" />

      <div className="container hero__inner">
        <p className="hero__hello reveal">Hello, I'm</p>
        <h1 className="hero__name reveal" style={{ '--d': '0.05s' }}>
          {profile.name}
        </h1>
        <h2 className="hero__role reveal" style={{ '--d': '0.12s' }}>
          <span className="grad-text">{profile.role}</span>
        </h2>
        <p className="hero__tagline reveal" style={{ '--d': '0.2s' }}>
          {profile.tagline}
        </p>

        <div className="hero__meta reveal" style={{ '--d': '0.28s' }}>
          <span>
            <Icon name="pin" size={15} /> {profile.location}
          </span>
          <span className="hero__dot" />
          <a href={`mailto:${profile.email}`}>
            <Icon name="mail" size={15} /> {profile.email}
          </a>
        </div>

        <div className="hero__actions reveal" style={{ '--d': '0.36s' }}>
          <a href="#projects" className="btn btn--primary">
            View my work <Icon name="arrow" size={16} />
          </a>
          <a href="#contact" className="btn btn--ghost">
            Get in touch
          </a>
        </div>

        <div className="hero__socials reveal" style={{ '--d': '0.44s' }}>
          {profile.socials.map((s) => (
            <a
              key={s.label}
              href={s.url}
              target={s.url.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              aria-label={s.label}
              title={s.label}
            >
              <Icon name={s.icon} size={20} />
            </a>
          ))}
        </div>
      </div>

      <a href="#about" className="hero__scroll" aria-label="Scroll down">
        <span />
      </a>
    </section>
  )
}
