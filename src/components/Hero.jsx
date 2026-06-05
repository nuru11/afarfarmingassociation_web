import { siteContent } from '../data/siteContent';
import { TablerIcon } from '../utils/icons';

export default function Hero() {
  const { hero } = siteContent;

  return (
    <section className="hero" id="home">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-orb hero-orb--1" />
        <div className="hero-orb hero-orb--2" />
        <div className="hero-orb hero-orb--3" />
      </div>
      <div className="site-inner">
        <div className="hero-inner">
          <div>
            <div className="anim-up d1">
              <span className="hero-tag">{hero.tag}</span>
              <h1 dangerouslySetInnerHTML={{ __html: hero.titleHtml }} />
              <p>{hero.text}</p>
              <div className="hero-am">{hero.amharic}</div>
              <div className="hero-btns">
                <a href={hero.buttons.primary.href} className="btn-primary">
                  {hero.buttons.primary.label}
                </a>
                <a href={hero.buttons.secondary.href} className="btn-outline">
                  {hero.buttons.secondary.label}
                </a>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            {hero.statCards.map((card, index) => (
              <div key={card.label} className={`hero-stat-card anim-up d${index + 2}`}>
                <div className="stat-icon">
                  <TablerIcon name={card.icon} size={20} />
                </div>
                <div>
                  <div className="stat-num">{card.num}</div>
                  <div className="stat-lbl">{card.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="hero-wave" />
    </section>
  );
}
