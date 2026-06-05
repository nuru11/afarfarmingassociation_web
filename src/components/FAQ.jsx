import { useState } from 'react';
import { siteContent } from '../data/siteContent';
import SectionHeader from './SectionHeader';
import ScrollReveal from './ScrollReveal';
import { TablerIcon } from '../utils/icons';

export default function FAQ() {
  const { faq } = siteContent;
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => setOpenIndex((current) => (current === index ? -1 : index));

  const onKeyDown = (event, index) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggle(index);
    }
  };

  return (
    <section className="section faq-sec" id="faq">
      <div className="site-inner">
        <SectionHeader tag={faq.tag} title={faq.title} centered />
        <div className="faq-list">
          {faq.items.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <ScrollReveal key={item.q} className="faq-item" delay={index * 60}>
                <button
                  type="button"
                  className={`faq-question${isOpen ? ' is-open' : ''}`}
                  aria-expanded={isOpen}
                  onClick={() => toggle(index)}
                  onKeyDown={(e) => onKeyDown(e, index)}
                >
                  <span>{item.q}</span>
                  <TablerIcon name="chevron-down" size={20} className="faq-chevron" />
                </button>
                <div className={`faq-answer${isOpen ? ' is-open' : ''}`} role="region">
                  <p>{item.a}</p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
