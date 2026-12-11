export default function SectionHeading({ eyebrow, title, description, link }) {
  return <div className="section-heading"><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{description && <p className="section-description">{description}</p>}</div>{link && <a className="section-link" href="#gifts">{link} <span>↗</span></a>}</div>;
}
