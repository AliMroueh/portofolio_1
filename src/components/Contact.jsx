import { profile } from '../data/portfolio.js'
import SectionHeading from './SectionHeading.jsx'
import Icon from './Icon.jsx'

export default function Contact() {
  return (
    <section id="contact" className="section section--alt">
      <div className="container">
        <div className="contact card reveal">
          <SectionHeading eyebrow="Let's talk" title="Get In Touch" center />
          <p className="contact__text">
            I'm open to new opportunities and collaborations. Whether you have a project in mind or
            just want to say hi — my inbox is always open.
          </p>

          <div className="contact__items">
            <a className="contact__item" href={`mailto:${profile.email}`}>
              <span className="contact__icon"><Icon name="mail" size={20} /></span>
              <span>
                <small>Email</small>
                {profile.email}
              </span>
            </a>
            <a className="contact__item" href={`tel:${profile.phone.replace(/\s/g, '')}`}>
              <span className="contact__icon"><Icon name="phone" size={20} /></span>
              <span>
                <small>Phone</small>
                {profile.phone}
              </span>
            </a>
            <div className="contact__item">
              <span className="contact__icon"><Icon name="pin" size={20} /></span>
              <span>
                <small>Location</small>
                {profile.location}
              </span>
            </div>
          </div>

          <a href={`mailto:${profile.email}`} className="btn btn--primary btn--lg">
            Say Hello <Icon name="arrow" size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}
