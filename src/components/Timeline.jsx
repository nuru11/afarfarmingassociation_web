import { siteContent } from '../data/siteContent';
import SectionHeader from './SectionHeader';
import ScrollReveal from './ScrollReveal';

export default function Timeline() {
  const { timeline } = siteContent;

  return (
    <section className="section timeline-sec" id="impact">
      <div className="site-inner">
        <SectionHeader tag={timeline.tag} title={timeline.title} subtitle={timeline.subtitle} />
        <div className="timeline">
          {timeline.milestones.map((item, index) => (
            <ScrollReveal key={item.year} className="timeline-item" delay={index * 80}>
              <div className="timeline-marker">
                <span className="timeline-year">{item.year}</span>
                <span className="timeline-line" aria-hidden="true" />
              </div>
              <div className="timeline-card">
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
