import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_LINKS } from '../data/data';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');
  const location = useLocation();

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

  // Check if current path is home page
  const isHomePage = location.pathname === '/';

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <Link to="/" className="nav-logo">AJ<span>.</span></Link>
        <ul className="nav-links">
          {NAV_LINKS.map(l => (
            <li key={l.href}>
              {isHomePage ? (
                <a
                  href={l.href}
                  className={active === l.href.replace('#','') ? 'active' : ''}
                  onClick={e => { e.preventDefault(); handleNav(l.href); }}
                >{l.label}</a>
              ) : (
                <Link to={`/${l.href}`} className={location.pathname === `/${l.href}` ? 'active' : ''}>
                  {l.label}
                </Link>
              )}
            </li>
          ))}
          <li>
            <Link to="/blog" className={location.pathname === '/blog' ? 'active' : ''}>Blog</Link>
          </li>
          <li>
            <Link to="/admin" className={location.pathname === '/admin' ? 'active' : ''}>Admin</Link>
          </li>
        </ul>
        {isHomePage ? (
          <a href="#contact" className="nav-cta" onClick={e => { e.preventDefault(); handleNav('#contact'); }}>
            Hire Me ✦
          </a>
        ) : (
          <Link to="/#contact" className="nav-cta">
            Hire Me ✦
          </Link>
        )}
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
        <Link to="/blog" onClick={() => setMenuOpen(false)}>Blog</Link>
        <Link to="/admin" onClick={() => setMenuOpen(false)}>Admin</Link>
        <a href="#contact" className="mob-cta" onClick={e => { e.preventDefault(); handleNav('#contact'); }}>
          Hire Me ✦
        </a>
      </div>
    </>
  );
}
