import React, { useState, useEffect } from 'react';
import { NAV_LINKS } from '../data/data';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = ['home','about','skills','experience','projects','education','contact'];
      let cur = 'home';
      sections.forEach(id => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 90) cur = id;
      });
      setActive(cur);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <a href="#home" className="nav-logo" onClick={() => handleNav('#home')}>AJ<span>.</span></a>
        <ul className="nav-links">
          {NAV_LINKS.map(l => (
            <li key={l.href}>
              <a
                href={l.href}
                className={active === l.href.replace('#','') ? 'active' : ''}
                onClick={e => { e.preventDefault(); handleNav(l.href); }}
              >{l.label}</a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="nav-cta" onClick={e => { e.preventDefault(); handleNav('#contact'); }}>
          Hire Me ✦
        </a>
        <button className={`hamburger ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          <span/><span/><span/>
        </button>
      </header>

      {/* Mobile Nav */}
      <div className={`mobile-nav ${menuOpen ? 'open' : ''}`}>
        {NAV_LINKS.map(l => (
          <a key={l.href} href={l.href} onClick={e => { e.preventDefault(); handleNav(l.href); }}>
            {l.label}
          </a>
        ))}
        <a href="#contact" className="mob-cta" onClick={e => { e.preventDefault(); handleNav('#contact'); }}>
          Hire Me ✦
        </a>
      </div>
    </>
  );
}
