import { siteContent } from '../data/siteContent';
import SectionHeader from './SectionHeader';
import ScrollReveal from './ScrollReveal';
import { TablerIcon } from '../utils/icons';

export default function MapSection() {
  const { map } = siteContent;

  return (
    <section className="map-sec" id="map">
      <div className="site-inner">
        <SectionHeader tag={map.tag} title={map.title} subtitle={map.subtitle} light />
        <div className="map-inner">
          <ScrollReveal className="map-visual" delay={80}>
            {map.embedUrl ? (
              <iframe
                src={map.embedUrl}
                title="Afar Region map"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div className="map-placeholder">
                <TablerIcon name="map-2" size={48} />
                <p>
                  Interactive map of Afar Region
                  <br />
                  <span>Add a Google Maps embed URL in siteContent.js</span>
                </p>
              </div>
            )}
          </ScrollReveal>
          <div className="woreda-list">
            {map.woredas.map((woreda, index) => (
              <ScrollReveal key={woreda.name} className="woreda-item" delay={index * 50}>
                <div className="woreda-dot" />
                <div className="woreda-name">{woreda.name}</div>
                <div className="woreda-stat">{woreda.stat}</div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
