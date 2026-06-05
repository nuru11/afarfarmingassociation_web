import { siteContent } from '../data/siteContent';

export default function Footer() {
  const { contact, footer } = siteContent;
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="site-inner">
        <p>
          &copy; {year} {contact.org}. All rights reserved.
        </p>
        <div className="footer-am">{footer.amharic}</div>
        <p>{footer.note}</p>
      </div>
    </footer>
  );
}
