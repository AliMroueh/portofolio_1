export default function SectionHeading({ eyebrow, title, center = false }) {
  return (
    <div className={`section-heading reveal ${center ? 'section-heading--center' : ''}`}>
      <span className="section-heading__eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
    </div>
  )
}
