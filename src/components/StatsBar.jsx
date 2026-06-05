import { siteContent } from '../data/siteContent';
import { useCountUp } from '../hooks/useCountUp';
import ScrollReveal from './ScrollReveal';

function StatItem({ stat, delay }) {
  const { display, ref } = useCountUp(stat.value, stat.animate);

  return (
    <ScrollReveal className="stat-item" delay={delay}>
      <div ref={ref}>
        <div className="num">{display}</div>
        <div className="lbl">{stat.label}</div>
      </div>
    </ScrollReveal>
  );
}

export default function StatsBar() {
  return (
    <div className="stats-bar">
      {siteContent.statsBar.map((stat, index) => (
        <StatItem key={stat.label} stat={stat} delay={index * 60} />
      ))}
    </div>
  );
}
