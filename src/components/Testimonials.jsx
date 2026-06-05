import { useEffect, useState } from 'react';
import { siteContent } from '../data/siteContent';
import SectionHeader from './SectionHeader';
import ScrollReveal from './ScrollReveal';
import { TablerIcon } from '../utils/icons';

const INTERVAL_MS = 5000;

export default function Testimonials() {
  const { testimonials } = siteContent;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = testimonials.quotes.length;

  useEffect(() => {
    if (paused) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setActive((i) => (i + 1) % total);
    }, INTERVAL_MS);

    return () => clearInterval(timer);
  }, [paused, total]);

  const goTo = (index) => setActive(index);
  const prev = () => setActive((i) => (i - 1 + total) % total);
  const next = () => setActive((i) => (i + 1) % total);

  return (
    <section className="section testimonials" id="testimonials">
      <div className="site-inner">
        <SectionHeader tag={testimonials.tag} title={testimonials.title} />
        <ScrollReveal variant="scale">
          <div
            className="testimonial-carousel"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <TablerIcon name="quote" size={40} className="testimonial-quote-icon" />
            <div className="testimonial-slides">
              {testimonials.quotes.map((quote, index) => (
                <blockquote
                  key={quote.author}
                  className={`testimonial-slide${index === active ? ' is-active' : ''}`}
                  aria-hidden={index !== active}
                >
                  <p>{quote.text}</p>
                  <footer>
                    <strong>{quote.author}</strong>
                    <span>
                      {quote.role} · {quote.location}
                    </span>
                  </footer>
                </blockquote>
              ))}
            </div>
            <div className="testimonial-controls">
              <button type="button" className="testimonial-arrow" onClick={prev} aria-label="Previous quote">
                <TablerIcon name="chevron-left" size={20} />
              </button>
              <div className="testimonial-dots" role="tablist" aria-label="Testimonial slides">
                {testimonials.quotes.map((quote, index) => (
                  <button
                    key={quote.author}
                    type="button"
                    role="tab"
                    className={`testimonial-dot${index === active ? ' is-active' : ''}`}
                    aria-label={`Go to quote ${index + 1}`}
                    aria-selected={index === active}
                    onClick={() => goTo(index)}
                  />
                ))}
              </div>
              <button type="button" className="testimonial-arrow" onClick={next} aria-label="Next quote">
                <TablerIcon name="chevron-right" size={20} />
              </button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
