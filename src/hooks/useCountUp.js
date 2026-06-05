import { useEffect, useState } from 'react';
import { useInView } from './useInView';

export function useCountUp(target, animate = true) {
  const { ref, inView } = useInView({ threshold: 0.3 });
  const [display, setDisplay] = useState(() => {
    if (!animate || typeof target !== 'number') return target;
    return 0;
  });

  useEffect(() => {
    if (!animate || typeof target !== 'number') {
      setDisplay(target);
      return;
    }

    if (!inView) return;

    const suffix = target > 1000 ? '+' : '';
    let current = 0;
    const step = Math.ceil(target / 60);

    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      setDisplay(`${current.toLocaleString()}${suffix}`);
      if (current >= target) clearInterval(timer);
    }, 25);

    return () => clearInterval(timer);
  }, [target, animate, inView]);

  return { display, ref };
}
