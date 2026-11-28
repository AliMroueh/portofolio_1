import { profile } from '../data/portfolio.js'
import Icon from './Icon.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <a href="#top" className="nav__logo">
          <span className="nav__logo-mark">AM</span>
        </a>
        <div className="footer__socials">
          {profile.socials.map((s) => (
            <a
              key={s.label}
              href={s.url}
              target={s.url.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              aria-label={s.label}
            >
              <Icon name={s.icon} size={18} />
            </a>
          ))}
        </div>
        <p>© {new Date().getFullYear()} {profile.name}. Built with React.</p>
      </div>
    </footer>
  )
}
