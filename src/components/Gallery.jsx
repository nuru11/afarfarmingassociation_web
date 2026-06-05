import { siteContent } from '../data/siteContent';
import SectionHeader from './SectionHeader';
import ScrollReveal from './ScrollReveal';
import { TablerIcon } from '../utils/icons';

export default function Gallery() {
  const { gallery } = siteContent;

  return (
    <section className="section gallery" id="gallery">
      <div className="site-inner">
        <SectionHeader tag={gallery.tag} title={gallery.title} subtitle={gallery.subtitle} />
        <div className="gallery-grid">
          {gallery.items.map((item, index) => (
            <ScrollReveal key={item.image || item.label} className="gal-cell" delay={index * 60}>
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.label}
                  className="gal-photo"
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <TablerIcon name={item.icon} size={item.iconSize || 52} color={item.iconColor} />
              )}
              <div className="gal-label">{item.label}</div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
