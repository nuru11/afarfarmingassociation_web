import { siteContent } from '../data/siteContent';
import SectionHeader from './SectionHeader';
import ScrollReveal from './ScrollReveal';
import { TablerIcon } from '../utils/icons';

export default function Programs() {
  const { programs } = siteContent;

  return (
    <section className="section programs" id="programs">
      <div className="site-inner">
        <SectionHeader tag={programs.tag} title={programs.title} subtitle={programs.subtitle} />
        <div className="programs-grid">
          {programs.items.map((item, index) => (
            <ScrollReveal key={item.title} className="prog-card" delay={index * 80}>
              <div className="prog-icon">
                <TablerIcon name={item.icon} size={22} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <a href={item.link} className="prog-link">
                Learn more <TablerIcon name="arrow-right" size={14} />
              </a>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
