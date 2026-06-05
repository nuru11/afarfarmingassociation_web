import { useEffect, useRef, useState } from 'react';

const VARIANTS = ['up', 'left', 'right', 'scale', 'fade'];

export default function ScrollReveal({ children, className = '', delay = 0, variant = 'up' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const safeVariant = VARIANTS.includes(variant) ? variant : 'up';

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`scroll-reveal scroll-reveal--${safeVariant}${visible ? ' is-visible' : ''}${className ? ` ${className}` : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
