import { siteContent } from '../data/siteContent';
import ScrollReveal from './ScrollReveal';
import { TablerIcon } from '../utils/icons';

export default function GetInvolved() {
  const { involved } = siteContent;

  return (
    <section className="involved" id="involved">
      <div className="site-inner">
        <div className="involved-inner">
          <ScrollReveal>
            <span className="sec-tag">Join Us</span>
            <h2>{involved.title}</h2>
            <p>{involved.text}</p>
            <div className="involved-am">{involved.amharic}</div>
            <a href={involved.cta.href} className="btn-primary">
              {involved.cta.label}
            </a>
          </ScrollReveal>
          <div className="action-cards">
            {involved.actions.map((action, index) => (
              <ScrollReveal key={action.title} delay={index * 70} className="action-card-wrap">
                <a href={action.href} className="action-card">
                  <TablerIcon name={action.icon} size={22} className="lead" />
                  <div>
                    <strong>{action.title}</strong>
                    <span>{action.subtitle}</span>
                  </div>
                  <TablerIcon name="chevron-right" size={18} className="chevron" />
                </a>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
