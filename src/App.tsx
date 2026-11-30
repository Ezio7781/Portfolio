import { useState, useEffect } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Code2,
  Compass,
  Copy,
  ExternalLink,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Palette,
  Phone,
  Sparkles,
  Terminal,
  TrendingUp,
  X,
} from 'lucide-react';
import {
  projects,
  experiences,
  education,
  certifications,
  skillCategories,
  personalPrinciples,
} from './content/projects';

const navigation = [
  { href: '#work', label: 'Selected Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills & Stack' },
  { href: '#about', label: 'Philosophy' },
  { href: '#contact', label: 'Contact' },
];

const contactEmail = 'ahaq7805@gmail.com';
const contactPhone = '+91 89754 36349';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'all' | 'web' | 'growth' | 'data' | 'brand'>('all');
  const [copied, setCopied] = useState(false);
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);
  const [istTime, setIstTime] = useState<string>('Bengaluru, IST');

  useEffect(() => {
    const updateTime = () => {
      try {
        const timeStr = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
        setIstTime(`${timeStr} IST`);
      } catch {
        setIstTime('Bengaluru, India');
      }
    };
    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    navigator.clipboard?.writeText(contactEmail).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }).catch(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    });
  };

  const filteredProjects = activeCategory === 'all'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <div className="site-canvas">
      <a className="skip-link" href="#main">Skip to main content</a>

      {/* Ambient Noise & Depth Layer */}
      <div className="ambient-background" aria-hidden="true">
        <div className="ambient-mesh ambient-mesh-1" />
        <div className="ambient-mesh ambient-mesh-2" />
        <div className="ambient-grid" />
      </div>

      {/* Header */}
      <header className="site-header">
        <div className="header-inner page-width">
          <a className="brand-signature" href="#top" aria-label="Abdul Haq — Growth Engineer">
            <div className="signature-mark">
              <span>AH</span>
              <div className="signature-beacon" />
            </div>
            <div className="signature-text">
              <span className="signature-name">Abdul Haq</span>
              <span className="signature-title">Growth · Creative · Tech</span>
            </div>
          </a>

          <nav className="desktop-nav" aria-label="Primary Navigation">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-cta-group">
            <button
              type="button"
              className={`copy-pill ${copied ? 'is-copied' : ''}`}
              onClick={handleCopyEmail}
              title="Copy email to clipboard"
            >
              {copied ? <Check size={13} className="text-emerald" /> : <Copy size={13} />}
              <span>{copied ? 'Copied Email' : 'ahaq7805@gmail.com'}</span>
            </button>

            <a className="btn-primary" href="#contact">
              <span>Let’s Talk</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>

            <button
              className="mobile-menu-trigger"
              type="button"
              aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <nav
          className={`mobile-menu-drawer ${menuOpen ? 'is-open' : ''}`}
          aria-label="Mobile Navigation"
          aria-hidden={!menuOpen}
        >
          <div className="mobile-menu-content">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="mobile-nav-link"
                onClick={() => setMenuOpen(false)}
              >
                <span>{item.label}</span>
                <ArrowRight size={16} />
              </a>
            ))}
            <div className="mobile-menu-footer">
              <button
                type="button"
                className="mobile-copy-button"
                onClick={handleCopyEmail}
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                <span>{copied ? 'Email Copied!' : 'Copy ahaq7805@gmail.com'}</span>
              </button>
              <a
                href="#contact"
                className="btn-primary mobile-cta-btn"
                onClick={() => setMenuOpen(false)}
              >
                <span>Get In Touch</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </nav>
      </header>

      <main id="main">
        {/* HERO SECTION */}
        <section className="hero-section" id="top">
          <div className="page-width hero-container">
            <div className="hero-content">
              <div className="hero-badge">
                <span className="live-pulse" />
                <span className="hero-badge-location">Bengaluru, India</span>
                <span className="hero-badge-sep">/</span>
                <span className="hero-badge-role">Growth & Marketing · Creative Design · Technology</span>
              </div>

              <h1 className="hero-headline">
                I build the systems where <span className="highlight-craft">creative execution</span>,{' '}
                <span className="highlight-code">code</span>, and{' '}
                <span className="highlight-growth">growth</span> collide.
              </h1>

              <p className="hero-subheading">
                Multidisciplinary professional with <strong>8+ years of experience</strong> across graphic design,
                digital content, sales and business operations, complemented by hands-on execution in growth initiatives,
                web engineering, and AI-enabled solutions. Currently <strong>Growth Engineer at Skyrise Education</strong>.
              </p>

              <div className="hero-actions-deck">
                <a className="btn-primary btn-large" href="#work">
                  <span>Explore Selected Work</span>
                  <ArrowDown size={15} />
                </a>

                <button
                  type="button"
                  className="btn-secondary btn-large"
                  onClick={handleCopyEmail}
                >
                  {copied ? <Check size={15} className="text-emerald" /> : <Copy size={15} />}
                  <span>{copied ? 'Email Copied!' : 'Copy Contact Email'}</span>
                </button>

                <a
                  className="btn-ghost"
                  href="https://linkedin.com/in/ab7781dul"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Linkedin size={15} />
                  <span>LinkedIn</span>
                </a>

                <a
                  className="btn-ghost"
                  href="https://github.com/Ezio7781"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github size={15} />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            {/* Interactive "Now in Bengaluru" Bento Terminal */}
            <div className="hero-bento">
              <div className="bento-card live-status-card">
                <div className="bento-header">
                  <div className="terminal-dots">
                    <span className="dot dot-red" />
                    <span className="dot dot-yellow" />
                    <span className="dot dot-green" />
                  </div>
                  <div className="terminal-title">
                    <Terminal size={12} />
                    <span>abdul-haq.growth — 2026.1</span>
                  </div>
                </div>

                <div className="bento-body">
                  <div className="status-row">
                    <div className="status-label">
                      <MapPin size={13} className="text-emerald" />
                      <span>Location</span>
                    </div>
                    <div className="status-value">
                      <span>Bengaluru, India</span>
                      <small className="time-badge">{istTime}</small>
                    </div>
                  </div>

                  <div className="status-row">
                    <div className="status-label">
                      <Briefcase size={13} className="text-emerald" />
                      <span>Active Role</span>
                    </div>
                    <div className="status-value">
                      <strong>Growth Engineer</strong>
                      <span>Skyrise Education, Bengaluru</span>
                    </div>
                  </div>

                  <div className="status-row">
                    <div className="status-label">
                      <GraduationCap size={13} className="text-emerald" />
                      <span>Education</span>
                    </div>
                    <div className="status-value">
                      <span>BCA (2023–2026)</span>
                      <span>IFIM College, Bengaluru</span>
                    </div>
                  </div>

                  <div className="status-row">
                    <div className="status-label">
                      <Code2 size={13} className="text-emerald" />
                      <span>Core Arsenal</span>
                    </div>
                    <div className="status-value tag-cloud">
                      <span className="mini-tag">React.js</span>
                      <span className="mini-tag">AngularJS</span>
                      <span className="mini-tag">Python</span>
                      <span className="mini-tag">TeleCRM</span>
                      <span className="mini-tag">Meta Ads</span>
                      <span className="mini-tag">Illustrator</span>
                    </div>
                  </div>

                  <div className="status-footer">
                    <div className="availability-indicator">
                      <span className="pulse-ping" />
                      <span>Open for Growth & Engineering Roles</span>
                    </div>
                    <a href="#contact" className="status-action-link">
                      Let’s connect <ArrowRight size={12} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Metrics Strip */}
          <div className="page-width metrics-strip">
            <div className="metric-cell">
              <span className="metric-number">8+</span>
              <span className="metric-label">Years of Multidisciplinary Execution (Design, Ops & Code)</span>
            </div>
            <div className="metric-cell">
              <span className="metric-number">3</span>
              <span className="metric-label">Live Educational Websites Shipped (Skyrise, Drona & Avanti)</span>
            </div>
            <div className="metric-cell">
              <span className="metric-number">Omni</span>
              <span className="metric-label">Lead Workflows Handled via TeleCRM, Meta Ads & WhatsApp</span>
            </div>
            <div className="metric-cell">
              <span className="metric-number">60%</span>
              <span className="metric-label">Reported Café Profitability Gain via Growth Operations</span>
            </div>
          </div>
        </section>

        {/* FEATURED WORK SECTION */}
        <section className="work-section section-padding" id="work">
          <div className="page-width">
            <div className="section-head-deck">
              <div>
                <div className="section-pill">
                  <Sparkles size={12} />
                  <span>Selected Case Studies · 2018 — 2026</span>
                </div>
                <h2 className="section-title">
                  Real business problems.<br />
                  <em className="font-editorial">Engineered solutions.</em>
                </h2>
              </div>
              <p className="section-narrative">
                From multi-brand web platforms and automated TeleCRM pipelines to internal analytics dashboards and AI-assisted tools.
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div className="category-filter-bar">
              <button
                type="button"
                className={`filter-tab ${activeCategory === 'all' ? 'is-active' : ''}`}
                onClick={() => setActiveCategory('all')}
              >
                <span>All Projects</span>
                <span className="tab-count">{projects.length}</span>
              </button>
              <button
                type="button"
                className={`filter-tab ${activeCategory === 'web' ? 'is-active' : ''}`}
                onClick={() => setActiveCategory('web')}
              >
                <Code2 size={13} />
                <span>Web & Portals</span>
                <span className="tab-count">
                  {projects.filter((p) => p.category === 'web').length}
                </span>
              </button>
              <button
                type="button"
                className={`filter-tab ${activeCategory === 'data' ? 'is-active' : ''}`}
                onClick={() => setActiveCategory('data')}
              >
                <TrendingUp size={13} />
                <span>Data & AI Tools</span>
                <span className="tab-count">
                  {projects.filter((p) => p.category === 'data').length}
                </span>
              </button>
              <button
                type="button"
                className={`filter-tab ${activeCategory === 'growth' ? 'is-active' : ''}`}
                onClick={() => setActiveCategory('growth')}
              >
                <Briefcase size={13} />
                <span>Growth & Ops</span>
                <span className="tab-count">
                  {projects.filter((p) => p.category === 'growth').length}
                </span>
              </button>
              <button
                type="button"
                className={`filter-tab ${activeCategory === 'brand' ? 'is-active' : ''}`}
                onClick={() => setActiveCategory('brand')}
              >
                <Palette size={13} />
                <span>Brand & Visuals</span>
                <span className="tab-count">
                  {projects.filter((p) => p.category === 'brand').length}
                </span>
              </button>
            </div>

            {/* Project Showcase Grid */}
            <div className="projects-grid">
              {filteredProjects.map((project) => {
                const isExpanded = expandedProjectId === project.id;
                return (
                  <article
                    key={project.id}
                    id={project.id}
                    className={`project-card ${project.image ? 'has-media' : ''} ${isExpanded ? 'is-expanded' : ''}`}
                  >
                    <div className="card-topline">
                      <div className="topline-left">
                        <span className="project-num">{project.number}</span>
                        <span className="topline-sep">/</span>
                        <span className="project-client">{project.client}</span>
                      </div>
                      <div className="topline-right">
                        <span className="project-cat-badge">{project.categoryLabel}</span>
                        <span className="project-year">{project.year}</span>
                      </div>
                    </div>

                    <div className="card-content-layout">
                      <div className="card-main-info">
                        <h3 className="project-card-title">{project.title}</h3>
                        <p className="project-tagline">{project.tagline}</p>
                        <p className="project-body-desc">{project.description}</p>

                        {/* Impact Highlights */}
                        <div className="project-metrics-row">
                          {project.metrics.map((metric) => (
                            <span key={metric} className="metric-chip">
                              <Check size={11} className="text-emerald" />
                              <span>{metric}</span>
                            </span>
                          ))}
                        </div>

                        {/* Tech Stack Chips */}
                        <div className="tech-stack-row">
                          {project.stack.map((tech) => (
                            <span key={tech} className="tech-chip">{tech}</span>
                          ))}
                        </div>

                        {/* Actions */}
                        <div className="card-action-bar">
                          {project.url && (
                            <a
                              href={project.url}
                              target="_blank"
                              rel="noreferrer"
                              className="btn-card-link"
                            >
                              <span>Visit {project.linkLabel || 'Live Site'}</span>
                              <ExternalLink size={13} />
                            </a>
                          )}

                          <button
                            type="button"
                            className="btn-expand-case"
                            onClick={() =>
                              setExpandedProjectId(isExpanded ? null : project.id)
                            }
                          >
                            <span>{isExpanded ? 'Hide Breakdown' : 'Case Study Breakdown'}</span>
                            <ArrowDown
                              size={13}
                              className={`expand-arrow ${isExpanded ? 'rotate-180' : ''}`}
                            />
                          </button>
                        </div>
                      </div>

                      {/* Visual Preview / Logo Display */}
                      {project.image && (
                        <div className="card-media-panel">
                          <div className="media-preview-box">
                            <img
                              src={project.image}
                              alt={project.imageAlt || project.title}
                              className="project-preview-img"
                              loading="lazy"
                            />
                            <div className="media-preview-caption">
                              <span>Official Emblem Architecture</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Expandable Case Study Deep Dive */}
                    {isExpanded && (
                      <div className="expanded-deep-dive">
                        <div className="deep-dive-grid">
                          <div className="deep-dive-column">
                            <span className="deep-dive-title">The Business Need</span>
                            <p>{project.need}</p>
                          </div>
                          <div className="deep-dive-column">
                            <span className="deep-dive-title">What I Built</span>
                            <p>{project.built}</p>
                          </div>
                          <div className="deep-dive-column">
                            <span className="deep-dive-title">Outcome & Impact</span>
                            <p>{project.outcome}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* EXPERIENCE & CAREER JOURNEY */}
        <section className="experience-section section-padding" id="experience">
          <div className="page-width">
            <div className="section-head-deck">
              <div>
                <div className="section-pill">
                  <Briefcase size={12} />
                  <span>Professional Experience · 2018 — Present</span>
                </div>
                <h2 className="section-title">
                  8+ years of growth,<br />
                  <em className="font-editorial">creative execution & operations.</em>
                </h2>
              </div>
              <p className="section-narrative">
                Proven track record supporting lead-generation and CRM workflows, improving marketing assets and website experiences, and building internal tools for operational visibility.
              </p>
            </div>

            <div className="timeline-container">
              {experiences.map((exp, index) => (
                <div key={exp.id} className="timeline-entry">
                  <div className="timeline-marker">
                    <div className="timeline-dot" />
                    {index < experiences.length - 1 && <div className="timeline-line" />}
                  </div>

                  <div className="timeline-card">
                    <div className="timeline-header">
                      <div>
                        <div className="timeline-role-row">
                          <h3 className="timeline-role">{exp.role}</h3>
                          {exp.badge && <span className="current-badge">{exp.badge}</span>}
                        </div>
                        <span className="timeline-company">{exp.company}</span>
                      </div>
                      <div className="timeline-meta">
                        <span className="timeline-period">{exp.period}</span>
                        <span className="timeline-loc">{exp.location}</span>
                      </div>
                    </div>

                    <p className="timeline-desc">{exp.description}</p>

                    <ul className="timeline-bullets">
                      {exp.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>

                    <div className="timeline-tags">
                      {exp.tags.map((tag) => (
                        <span key={tag} className="timeline-tag">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Education & Certifications Dual Grid */}
            <div className="edu-cert-container">
              <div className="education-spotlight">
                <div className="education-icon-box">
                  <GraduationCap size={28} className="text-emerald" />
                </div>
                <div className="education-content">
                  <span className="edu-eyebrow">Academic Education</span>
                  <h3 className="edu-degree">{education.degree}</h3>
                  <span className="edu-inst">{education.institution} · {education.period}</span>
                  <p className="edu-desc">
                    Comprehensive computer applications curriculum covering software engineering, database systems (MongoDB, SQL), web application architecture, and AI-enabled software engineering.
                  </p>
                  <div className="edu-focus-tags">
                    {education.focus.map((f) => (
                      <span key={f} className="edu-chip">{f}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="certifications-deck">
                <div className="cert-head">
                  <Award size={22} className="text-emerald" />
                  <div>
                    <span className="cert-eyebrow">Continuous Learning</span>
                    <h3 className="cert-title">Verified Certifications</h3>
                  </div>
                </div>
                <div className="cert-cards-list">
                  {certifications.map((cert) => (
                    <div key={cert.name} className="cert-card">
                      <div className="cert-card-top">
                        <span className="cert-badge">Verified</span>
                        <span className="cert-name">{cert.name}</span>
                      </div>
                      <span className="cert-focus">{cert.focus}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS & TOOL ARSENAL */}
        <section className="skills-section section-padding" id="skills">
          <div className="page-width">
            <div className="section-head-deck">
              <div>
                <div className="section-pill">
                  <Layers size={12} />
                  <span>Core Skills & Tooling</span>
                </div>
                <h2 className="section-title">
                  Hands-on toolkit across<br />
                  <em className="font-editorial">growth, design & engineering.</em>
                </h2>
              </div>
              <p className="section-narrative">
                Every tool here represents real-world execution — driving leads, automating handoffs, designing visual identities, and deploying web applications.
              </p>
            </div>

            <div className="skills-bento-grid">
              {skillCategories.map((cat, idx) => (
                <div key={cat.title} className="skill-bento-card">
                  <div className="skill-card-top">
                    <span className="skill-card-idx">0{idx + 1}</span>
                    <h3 className="skill-card-title">{cat.title}</h3>
                  </div>
                  <p className="skill-card-sub">{cat.subtitle}</p>

                  <div className="skill-pill-wrap">
                    {cat.skills.map((skill) => (
                      <div key={skill.name} className="interactive-skill-pill">
                        <span className="skill-pill-dot" />
                        <span>{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* GUIDING PRINCIPLES */}
        <section className="about-section section-padding" id="about">
          <div className="page-width">
            <div className="section-head-deck">
              <div>
                <div className="section-pill">
                  <Compass size={12} />
                  <span>Work Ethic & Mindset</span>
                </div>
                <h2 className="section-title">
                  How I think.<br />
                  <em className="font-editorial">How I execute.</em>
                </h2>
              </div>
              <p className="section-narrative">
                Creative execution with technical problem-solving and a business-focused approach.
              </p>
            </div>

            <div className="principles-grid">
              {personalPrinciples.map((principle) => (
                <div key={principle.number} className="principle-card">
                  <span className="principle-num">{principle.number}</span>
                  <h3 className="principle-title">{principle.title}</h3>
                  <p className="principle-desc">{principle.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="contact-section" id="contact">
          <div className="page-width contact-wrap">
            <div className="contact-main">
              <div className="section-pill pill-light">
                <span className="live-pulse" />
                <span>Let’s Build Something Impactful</span>
              </div>

              <h2 className="contact-title">
                Ready to accelerate your growth initiatives or{' '}
                <em className="font-editorial">web platform?</em>
              </h2>

              <p className="contact-desc">
                Whether you need a Growth Engineer to optimize lead funnels and TeleCRM pipelines, or a versatile builder to deliver high-converting web apps and branding assets — let’s connect.
              </p>

              <div className="contact-actions">
                <a
                  className="btn-primary btn-large btn-contact-direct"
                  href={`mailto:${contactEmail}?subject=Growth%20Engineering%20Opportunity%20-%20Abdul%20Haq`}
                >
                  <Mail size={16} />
                  <span>Send Direct Email</span>
                  <ArrowUpRight size={15} />
                </a>

                <button
                  type="button"
                  className="btn-secondary btn-large"
                  onClick={handleCopyEmail}
                >
                  {copied ? <Check size={16} className="text-emerald" /> : <Copy size={16} />}
                  <span>{copied ? 'Email Copied!' : 'Copy Email Address'}</span>
                </button>
              </div>

              <div className="contact-details-grid">
                <div className="detail-item">
                  <span className="detail-label">
                    <Mail size={12} className="text-emerald" style={{ display: 'inline', marginRight: 5 }} />
                    Direct Email
                  </span>
                  <a href={`mailto:${contactEmail}`} className="detail-value">{contactEmail}</a>
                </div>
                <div className="detail-item">
                  <span className="detail-label">
                    <Phone size={12} className="text-emerald" style={{ display: 'inline', marginRight: 5 }} />
                    Direct Phone
                  </span>
                  <a href={`tel:${contactPhone.replace(/\s+/g, '')}`} className="detail-value">{contactPhone}</a>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Base Location</span>
                  <span className="detail-value">Bengaluru, Karnataka, India</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Engagement Modes</span>
                  <span className="detail-value">On-Site · Hybrid · Remote Worldwide</span>
                </div>
              </div>
            </div>

            <div className="contact-channels-deck">
              <span className="channels-title">Online Channels & Profiles</span>
              <div className="channel-links">
                <a
                  href="https://linkedin.com/in/ab7781dul"
                  target="_blank"
                  rel="noreferrer"
                  className="channel-card"
                >
                  <div className="channel-icon-box">
                    <Linkedin size={18} />
                  </div>
                  <div className="channel-info">
                    <span className="channel-name">LinkedIn</span>
                    <span className="channel-handle">linkedin.com/in/ab7781dul</span>
                  </div>
                  <ArrowUpRight size={14} className="channel-arrow" />
                </a>

                <a
                  href="https://github.com/Ezio7781"
                  target="_blank"
                  rel="noreferrer"
                  className="channel-card"
                >
                  <div className="channel-icon-box">
                    <Github size={18} />
                  </div>
                  <div className="channel-info">
                    <span className="channel-name">GitHub</span>
                    <span className="channel-handle">github.com/Ezio7781</span>
                  </div>
                  <ArrowUpRight size={14} className="channel-arrow" />
                </a>

                <a
                  href={`mailto:${contactEmail}`}
                  className="channel-card"
                >
                  <div className="channel-icon-box">
                    <Mail size={18} />
                  </div>
                  <div className="channel-info">
                    <span className="channel-name">Direct Mail</span>
                    <span className="channel-handle">{contactEmail}</span>
                  </div>
                  <ArrowUpRight size={14} className="channel-arrow" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="page-width footer-inner">
          <div className="footer-left">
            <span className="footer-logo">AH</span>
            <div>
              <span className="footer-name">Abdul Haq</span>
              <span className="footer-sub">Growth Engineer · Creative Design · Technology · Bengaluru</span>
            </div>
          </div>

          <div className="footer-center">
            <span>© {new Date().getFullYear()} Abdul Haq. Built with craft, code & business clarity.</span>
          </div>

          <div className="footer-right">
            <a href="#top" className="back-to-top">
              <span>Back to Top</span>
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
