import { siteContent } from '../data/siteContent';
import SectionHeader from './SectionHeader';
import ScrollReveal from './ScrollReveal';
import { TablerIcon } from '../utils/icons';

export default function About() {
  const { about } = siteContent;

  return (
    <section className="section about" id="about">
      <div className="site-inner">
        <SectionHeader tag={about.tag} title={about.title} subtitle={about.subtitle} />
        <div className="about-grid">
          <ScrollReveal variant="left" className="about-text">
            <div className="about-block">
              <h3>
                <TablerIcon name="target" size={20} /> Our Mission
              </h3>
              <p>{about.mission}</p>
            </div>
            <div className="about-block">
              <h3>
                <TablerIcon name="eye" size={20} /> Our Vision
              </h3>
              <p>{about.vision}</p>
            </div>
          </ScrollReveal>
          <div className="about-values">
            {about.values.map((value, index) => (
              <ScrollReveal key={value.title} variant="right" className="value-card" delay={index * 100}>
                <div className="value-icon">
                  <TablerIcon name={value.icon} size={22} />
                </div>
                <h4>{value.title}</h4>
                <p>{value.desc}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
