import { siteContent } from '../data/siteContent';
import { TablerIcon } from '../utils/icons';

export default function ContactStrip() {
  const { contact } = siteContent;

  return (
    <div className="contact-strip">
      <div className="site-inner">
        <p>
          <strong>{contact.org}</strong> &middot; {contact.location}
        </p>
        <div className="contact-items">
          <div className="contact-item">
            <TablerIcon name="mail" size={16} />
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
          <div className="contact-item">
            <TablerIcon name="phone" size={16} />
            {contact.phone}
          </div>
          <div className="contact-item">
            <TablerIcon name="map-pin" size={16} />
            {contact.pin}
          </div>
        </div>
      </div>
    </div>
  );
}
