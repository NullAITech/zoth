import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { ZothLogo } from './ZothLogo';

const NAV_ITEMS = [
  { to: '/projects', label: 'Projects' },
  { to: '/tools', label: 'Tools' },
  { to: '/agents', label: 'Agents' },
  { to: '/devices', label: 'Devices' },
  { to: '/brand', label: 'Brand' },
];

export function Navbar({ theme, onToggleTheme, onOpenSearch }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav-wrap">
      <div className="container">
        <div className="nav-inner">
          <Link to="/" style={{ textDecoration: 'none' }} aria-label="Zoth Home">
            <ZothLogo size={22} showWordmark showByline />
          </Link>

          <nav className="nav-links desktop-nav" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="btn btn-sm"
              onClick={onOpenSearch}
              aria-label="Open universal search"
              title="Search tools and pages (⌘K)"
            >
              <Search size={14} aria-hidden="true" />
              <span className="desktop-nav">Search</span>
              <kbd style={{ fontFamily: 'var(--font-mono)', fontSize: 11, opacity: 0.7 }}>⌘K</kbd>
            </button>
            <Link to="/get" className="btn btn-primary btn-sm desktop-nav">
              Get Zoth
            </Link>
            <button
              type="button"
              className="icon-btn"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {theme === 'dark' ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
            </button>
            <button
              type="button"
              className="icon-btn mobile-only"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle navigation menu"
            >
              {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="mobile-drawer mobile-only" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
            <Link to="/get" className="btn btn-primary" onClick={() => setOpen(false)}>
              Get Zoth
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
