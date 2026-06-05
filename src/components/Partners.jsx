import { siteContent } from '../data/siteContent';
import SectionHeader from './SectionHeader';

export default function Partners() {
  const { partners } = siteContent;
  const items = [...partners.logos, ...partners.logos];

  return (
    <section className="section partners" id="partners">
      <div className="site-inner">
        <SectionHeader tag={partners.tag} title={partners.title} centered />
      </div>
      <div className="marquee" aria-label="Partner organisations">
        <div className="marquee-track">
          {items.map((logo, index) => (
            <div key={`${logo.abbr}-${index}`} className="partner-badge" title={logo.name}>
              <span className="partner-abbr">{logo.abbr}</span>
              <span className="partner-name">{logo.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
