import React, { useEffect, useState } from 'react';
import { ABOUT, SKILLS, EXPERIENCE, PROJECTS, EDUCATION, TRAINING, MARQUEE_ITEMS, CONTACT } from '../data/data';
import anilPhoto from '../assets/anil.jpg';
import './Sections.css';

/* ── Scroll-reveal observer ── */
function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.08 }
    );
    setTimeout(() => {
      document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
    }, 100);
    return () => obs.disconnect();
  }, []);
}

/* ══════════════════════════════
   MARQUEE
══════════════════════════════ */
export function Marquee() {
  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="marquee-section" aria-hidden="true">
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span className="m-item" key={i}>{item}</span>
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════════
   ABOUT
══════════════════════════════ */
export function About() {
  useReveal();
  return (
    <section className="section alt" id="about">
      <div className="container">
        <div className="about-grid">

          {/* Visual col */}
          <div className="about-visual reveal">
            <div className="about-img-wrap">
              <img src={anilPhoto} alt="Anil Jiragyale" />
            </div>
            <div className="about-accent-card">
              <div className="aac-big">GSK</div>
              <div className="aac-small">Graduate Intern</div>
            </div>
            <div className="about-badge">
              <span className="ab-dot" />
              Open to Opportunities
            </div>
          </div>

          {/* Text col */}
          <div className="about-text reveal d1">
            <div className="sec-label">About Me</div>
            <h2 className="sec-title">Crafting Scalable <span>AI &amp; Web</span> Solutions</h2>
            {ABOUT.paragraphs.map((p, i) => (
              <p key={i} className="about-p" dangerouslySetInnerHTML={{ __html: p }} />
            ))}
            <div className="about-tags">
              {ABOUT.tags.map((t, i) => <span className="about-tag" key={i}>{t}</span>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════
   SKILLS
══════════════════════════════ */
export function Skills() {
  useReveal();
  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="sec-label reveal">Technical Expertise</div>
        <h2 className="sec-title reveal">My Technical <span>Toolbox</span></h2>
        <p className="sec-sub reveal">Full-spectrum skills spanning AI/ML, full-stack engineering, DevOps and enterprise architecture.</p>
        <div className="skills-grid">
          {SKILLS.map((s, i) => (
            <div className={`skill-card reveal d${(i % 3) + 1}`} key={i}>
              <div className="sk-icon">{s.icon}</div>
              <div className="sk-name">{s.name}</div>
              <div className="sk-tags">
                {s.tags.map((t, j) => <span className="sk-tag" key={j}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════
   EXPERIENCE
══════════════════════════════ */
export function Experience() {
  useReveal();
  return (
    <section className="section alt" id="experience">
      <div className="container">
        <div className="sec-label reveal">Journey</div>
        <h2 className="sec-title reveal">Work <span>Experience</span></h2>
        <p className="sec-sub reveal">Building real-world enterprise AI solutions at GlaxoSmithKline — one of the world's leading pharma companies.</p>
        <div className="exp-timeline">
          {EXPERIENCE.map((exp, i) => (
            <div className={`exp-item reveal d${i + 1}`} key={i}>
              <div className={`exp-card ${exp.type === 'current' ? 'exp-current' : ''}`}>
                {exp.type === 'current' && <div className="exp-current-badge">● Current Role</div>}
                <div className="exp-top">
                  <div>
                    <div className="exp-co">{exp.company}</div>
                    <div className="exp-role">{exp.role}</div>
                    <div className="exp-loc">📍 {exp.location}</div>
                  </div>
                  <span className="exp-date">{exp.date}</span>
                </div>
                <ul className="exp-bullets">
                  {exp.bullets.map((b, j) => <li key={j}>{b}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════
   PROJECTS
══════════════════════════════ */
export function Projects() {
  useReveal();
  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="sec-label reveal">Portfolio</div>
        <h2 className="sec-title reveal">All <span>Projects</span></h2>
        <p className="sec-sub reveal">From enterprise AI platforms at GSK GCC to open-source full-stack & ML projects.</p>

        <div className="projects-grid">
          {PROJECTS.map((p, i) => (
            <div
              className={`proj-card reveal ${i % 2 === 1 ? 'd1' : ''} ${p.highlight ? 'proj-featured-card' : ''}`}
              key={i}
            >
              <div className="proj-img-wrap">
                <img src={p.img} alt={p.name} />
                <div className="proj-img-overlay" />
                <span className="proj-cat-badge">{p.cat}</span>
                <span className="proj-num-badge">{p.num}</span>
              </div>
              <div className="proj-body">
                <h3 className="proj-name">{p.name}</h3>
                <p className="proj-desc">{p.desc}</p>
                <div className="proj-stack">
                  {p.stack.map((s, j) => <span className="ps-tag" key={j}>{s}</span>)}
                </div>
                <div className="proj-footer">
                  <span className="proj-badge">{p.badge}</span>
                  {p.link ? (
                    <a href={p.link} target="_blank" rel="noreferrer" className="proj-link">
                      {p.link.includes('github') ? 'GitHub →' : 'Live Demo →'}
                    </a>
                  ) : (
                    <span className="proj-private">🔒 Enterprise / Private</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════
   EDUCATION
══════════════════════════════ */
export function Education() {
  useReveal();
  return (
    <section className="section alt" id="education">
      <div className="container">
        <div className="sec-label reveal">Background</div>
        <h2 className="sec-title reveal">Education &amp; <span>Training</span></h2>
        <p className="sec-sub reveal">Strong academic foundation from B.E. Computer Science, combined with intensive practical training.</p>

        <div className="edu-grid">
          {EDUCATION.map((e, i) => (
            <div className={`edu-card reveal d${i + 1}`} key={i}>
              <div className="edu-icon">{e.icon}</div>
              <div className="edu-degree">{e.degree}</div>
              <div className="edu-school">{e.school}</div>
              <div className="edu-meta">{e.meta}</div>
              <span className="edu-score">{e.score}</span>
            </div>
          ))}
        </div>

        <h3 className="train-heading reveal">Training &amp; Internships</h3>
        <div className="train-grid">
          {TRAINING.map((t, i) => (
            <div className={`train-card reveal d${i + 1}`} key={i}>
              <div className="train-icon">{i === 0 ? '💻' : '🤖'}</div>
              <div className="train-title">{t.title}</div>
              <div className="train-org">{t.org}</div>
              <div className="train-date">📅 {t.date}</div>
              <div className="train-desc">{t.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════
   CONTACT
══════════════════════════════ */
export function Contact() {
  const [form, setForm] = useState({
    name: '', email: '', company: '',
    subject: 'Job Opportunity – AI / ML Role', message: '',
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handle = e => setForm(prev => ({ ...prev, [e.target.id]: e.target.value }));

  const submit = async () => {
    if (!form.name || !form.email || !form.message) {
      alert('Please fill in Name, Email and Message.'); return;
    }
    setSending(true);
    try {
      const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id:  CONTACT.emailjs.serviceId,
          template_id: CONTACT.emailjs.templateId,
          user_id:     CONTACT.emailjs.publicKey,
          template_params: {
            name: form.name, email: form.email,
            company: form.company || 'Not provided',
            subject: form.subject, message: form.message,
            to_email: CONTACT.email,
          },
        }),
      });
      if (!res.ok) throw new Error('fail');
    } catch {
      const body = encodeURIComponent(
        `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company || 'N/A'}\n\nMessage:\n${form.message}`
      );
      window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(form.subject)}&body=${body}`;
    }
    setSending(false);
    setSent(true);
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="sec-label reveal">Get In Touch</div>
        <h2 className="sec-title reveal">Let's <span>Work Together</span></h2>
        <p className="sec-sub reveal">Open to AI Engineer, GenAI Developer &amp; Full Stack roles. Bangalore-based — hybrid or remote welcome.</p>
        <div className="contact-wrap">

          {/* Left info */}
          <div className="contact-info reveal">
            <h3>Say Hello 👋</h3>
            <p>Whether it's a job opportunity, collaboration or just a hello — I'd love to hear from you. I respond within 24 hours.</p>
            <div className="ci-list">
              <a href={`mailto:${CONTACT.email}`} className="ci-row">
                <span className="ci-icon">✉️</span>
                <div><div className="ci-label">Email</div><div className="ci-val">{CONTACT.email}</div></div>
              </a>
              <a href={`tel:${CONTACT.phone.replace(/\s/g,'')}`} className="ci-row">
                <span className="ci-icon">📱</span>
                <div><div className="ci-label">Phone</div><div className="ci-val">{CONTACT.phone}</div></div>
              </a>
              <div className="ci-row">
                <span className="ci-icon">📍</span>
                <div><div className="ci-label">Location</div><div className="ci-val">{CONTACT.location}</div></div>
              </div>
            </div>
            <div className="soc-row">
              <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" className="soc-btn">
                <i className="fab fa-linkedin" /> LinkedIn
              </a>
              <a href={CONTACT.github} target="_blank" rel="noreferrer" className="soc-btn">
                <i className="fab fa-github" /> GitHub
              </a>
            </div>
          </div>

          {/* Right form */}
          <div className="contact-form reveal d1">
            <h3>Send a Message</h3>
            <p className="f-hint">All fields marked * are required.</p>

            {sent ? (
              <div className="form-success">
                <div className="fs-emoji">🎉</div>
                <h4>Message Sent!</h4>
                <p>Thanks for reaching out — Anil will reply within 24 hours.</p>
              </div>
            ) : (
              <>
                <div className="f-row-2">
                  <div className="f-field">
                    <label htmlFor="name">Name *</label>
                    <input id="name" type="text" placeholder="John Smith" value={form.name} onChange={handle} />
                  </div>
                  <div className="f-field">
                    <label htmlFor="email">Email *</label>
                    <input id="email" type="email" placeholder="john@company.com" value={form.email} onChange={handle} />
                  </div>
                </div>
                <div className="f-field">
                  <label htmlFor="company">Company</label>
                  <input id="company" type="text" placeholder="Google, Infosys, Startup..." value={form.company} onChange={handle} />
                </div>
                <div className="f-field">
                  <label htmlFor="subject">Subject</label>
                  <select id="subject" value={form.subject} onChange={handle}>
                    <option>Job Opportunity – AI / ML Role</option>
                    <option>Job Opportunity – Full Stack Role</option>
                    <option>Freelance Project</option>
                    <option>Collaboration / Partnership</option>
                    <option>General Inquiry</option>
                  </select>
                </div>
                <div className="f-field">
                  <label htmlFor="message">Message *</label>
                  <textarea id="message" rows="5" placeholder="Tell me about the opportunity or project..." value={form.message} onChange={handle} />
                </div>
                <button className="btn-send" onClick={submit} disabled={sending}>
                  {sending ? '⏳ Sending...' : 'Send Message ✉'}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════
   FOOTER
══════════════════════════════ */
export function Footer() {
  const scroll = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="footer-logo">AJ<span>.</span></span>
          <p>Graduate Intern · AI Engineer · Full Stack Developer</p>
        </div>
        <nav className="footer-nav">
          {['home','about','skills','experience','projects','education','contact'].map(id => (
            <button key={id} onClick={() => scroll(id)}>
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </button>
          ))}
        </nav>
        <div className="footer-social">
          <a href={CONTACT.linkedin} target="_blank" rel="noreferrer"><i className="fab fa-linkedin" /></a>
          <a href={CONTACT.github} target="_blank" rel="noreferrer"><i className="fab fa-github" /></a>
          <a href={`mailto:${CONTACT.email}`}><i className="fas fa-envelope" /></a>
        </div>
      </div>
      <div className="footer-bottom">
        © 2026 <strong>Anil Channappa Jiragyale</strong>. Built with React. All rights reserved.
      </div>
    </footer>
  );
}
