export default function SectionHeading({ eyebrow, title, description, number }) {
  return (
    <div className="section-heading">
      <div className="eyebrow"><span className="eyebrow-line" />{number} / {eyebrow}</div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}
