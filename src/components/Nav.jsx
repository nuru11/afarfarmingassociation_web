import { useMemo, useState } from 'react';
import { siteContent } from '../data/siteContent';
import { useNavScroll } from '../hooks/useNavScroll';
import { useScrollSpy } from '../hooks/useScrollSpy';
import { TablerIcon } from '../utils/icons';

export default function Nav() {
  const { brand, nav } = siteContent;
  const scrolled = useNavScroll();
  const [menuOpen, setMenuOpen] = useState(false);

  const sectionIds = useMemo(
    () => nav.map((item) => item.href.replace('#', '')).filter(Boolean),
    [nav]
  );
  const activeId = useScrollSpy(sectionIds);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className={`nav${scrolled ? ' nav--scrolled' : ''}${menuOpen ? ' nav--open' : ''}`}>
      <div className="site-inner nav-inner">
        <a href="#home" className="nav-logo" onClick={closeMenu}>
          <img src="/logo.png" alt={brand.name} className="nav-logo-img" width={48} height={48} />
          <div className="nav-brand">
            {brand.name}
            <small>{brand.subtitle}</small>
          </div>
        </a>

        <button
          type="button"
          className="nav-toggle"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <TablerIcon name={menuOpen ? 'x' : 'menu'} size={22} />
        </button>

        <div className="nav-links">
          {nav.map((item) => {
            const id = item.href.replace('#', '');
            const isActive = activeId === id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={isActive ? 'is-active' : ''}
                onClick={closeMenu}
              >
                {item.label}
              </a>
            );
          })}
          <a href={brand.donateUrl} className="nav-cta" onClick={closeMenu}>
            {brand.donateLabel}
          </a>
        </div>
      </div>
      {menuOpen && <button type="button" className="nav-backdrop" aria-label="Close menu" onClick={closeMenu} />}
    </nav>
  );
}
