import React, { useEffect, useState } from 'react';
import { HERO, CONTACT } from '../data/data';
import anilPhoto from '../assets/anil.jpg';
import './Hero.css';

export default function Hero() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  return (
    <section className="hero" id="home">

      {/* ── LEFT ── */}
      <div className={`hero-left ${visible ? 'hero-in' : ''}`}>
        <div className="status-pill">
          <span className="pulse-dot" />
          Open to Full-Time Opportunities
        </div>

        <p className="eyebrow">Graduate Intern · AI Engineer · Full Stack Developer</p>

        <h1 className="hero-name">
          {HERO.name}
          <em>{HERO.surname}</em>
        </h1>

        <p className="hero-role-line">
          <span className="role-bar" />
          {HERO.company}
        </p>

        <p className="hero-desc" dangerouslySetInnerHTML={{ __html: HERO.desc }} />

        <div className="hero-btns">
          <a
            href="#contact"
            className="btn btn-filled"
            onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
          >
            Get In Touch ✉
          </a>
          <a
            href="#projects"
            className="btn btn-outlined"
            onClick={e => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }}
          >
            View Projects →
          </a>
          <a
            href={CONTACT.linkedin}
            target="_blank"
            rel="noreferrer"
            className="btn btn-icon"
            title="LinkedIn"
          >
            <i className="fab fa-linkedin" />
          </a>
          <a
            href={CONTACT.github}
            target="_blank"
            rel="noreferrer"
            className="btn btn-icon"
            title="GitHub"
          >
            <i className="fab fa-github" />
          </a>
        </div>

        <div className="hero-stats">
          {HERO.stats.map((s, i) => (
            <div className="hstat" key={i}>
              <div className="hstat-num">{s.num}</div>
              <div className="hstat-lbl">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── RIGHT — dark panel with photo ── */}
      <div className="hero-right">
        <div className="photo-scene">
          <div className="photo-wrap">
            {/* Spinning rings */}
            <div className="ring ring-1" />
            <div className="ring ring-2" />
            <div className="ring ring-3" />

            {/* Photo */}
            <div className="photo-circle">
              <img src={anilPhoto} alt="Anil Jiragyale" />
            </div>

            {/* Floating chips */}
            <div className="chip chip-a">
              <strong>GSK GCC</strong>
              <span>Graduate Intern</span>
            </div>
            <div className="chip chip-b">
              <strong>+30%</strong>
              <span>Accuracy Boost</span>
            </div>
            <div className="chip chip-c">
              <strong>📍</strong>
              <span>Bangalore, India</span>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
