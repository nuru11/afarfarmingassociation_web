import ScrollReveal from './ScrollReveal';

export default function SectionHeader({ tag, title, subtitle, light = false, centered = true }) {
  return (
    <ScrollReveal className={`sec-header${centered ? ' sec-header--center' : ''}${light ? ' sec-header--light' : ''}`}>
      {tag && <div className="sec-tag">{tag}</div>}
      {title && <h2 className="sec-title">{title}</h2>}
      {subtitle && <p className="sec-sub">{subtitle}</p>}
    </ScrollReveal>
  );
}
