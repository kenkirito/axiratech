/* eslint-disable react/no-unescaped-entities */
import Image from 'next/image'
import ClientInteractions, { type RecaptchaConfig } from '@/components/ClientInteractions'
import HeroTerminal from '@/components/HeroTerminal'
import TechExplorer from '@/components/TechExplorer'
import Estimator from '@/components/Estimator'
import CommandPalette from '@/components/CommandPalette'
import ThemeToggle from '@/components/ThemeToggle'
import { ArrowRight, ArrowUpRight, serviceIcons, uiIcons } from '@/components/icons'
import { BOOKING_URL, EMAIL, LINKEDIN_COMPANY, SHOW_TESTIMONIALS, clients, engagements, processSteps, projects, services, team, type Project } from '@/content/site'

function ProjectFrame({ p }: { p: Project }) {
  const host = p.href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/.*$/, '')
  return (
    <a className="pf" href={p.href} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${p.title}`}>
      <div className="pf-bar" aria-hidden="true"><i /><i /><i /><span>{host}</span></div>
      <div className="pf-screen">
        {p.image ? (
          <Image src={p.image} alt={`Screenshot of ${p.title}`} fill sizes="(max-width: 768px) 100vw, 560px" className="pf-img" style={p.zoom ? { ['--z' as string]: p.zoom } : undefined} />
        ) : (
          <div className="pf-ph" aria-hidden="true" style={{ ['--ph' as string]: p.accent || 'var(--cyan)' }}>
            <div className="pf-ph-nav" /><div className="pf-ph-hero" />
            <div className="pf-ph-row"><div /><div /><div /></div>
          </div>
        )}
      </div>
    </a>
  )
}

// Read on the server so the site key reaches the browser without needing a NEXT_PUBLIC_ prefix.
const siteKey = process.env.RECAPTCHA_SITE_KEY ?? process.env.recaptcha_site_key ?? ''
const recaptcha: RecaptchaConfig = siteKey
  ? { siteKey, version: process.env.RECAPTCHA_VERSION === 'v2' ? 'v2' : 'v3' }
  : null

export default function Home() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <ClientInteractions recaptcha={recaptcha} />
      <CommandPalette />

      {/* ════════════════════════ NAV ════════════════════════ */}
      <header>
        <nav id="nav" aria-label="Main navigation">
          <div className="container">
            <div className="nav-inner">
              <a href="#" className="logo" aria-label="AxiraTech home"><Image src="/logo-mark.png" alt="" width={36} height={36} className="logo-mark" priority />AxiraTech</a>
              <button className="hamburger" id="hamburger" aria-label="Toggle menu" aria-expanded="false" aria-controls="nav-menu">
                <span></span>
                <span></span>
                <span></span>
              </button>
              <div className="nav-menu" id="nav-menu">
                <ul className="nav-links">
                  <li><a href="#portfolio">Work</a></li>
                  <li><a href="#services">Services</a></li>
                  <li><a href="#engagement">Pricing Models</a></li>
                  <li><a href="#estimate">Estimate</a></li>
                  <li><a href="#about">About</a></li>
                  <li><a href="#contact">Contact</a></li>
                </ul>
                <ThemeToggle />
                <a href="#contact" className="nav-cta">Start a Project</a>
              </div>
            </div>
          </div>
        </nav>
      </header>
      <main id="main">

        {/* ════════════════════════ HERO ════════════════════════ */}
        <section id="hero">
          <div className="orb orb-a"></div>
          <div className="orb orb-b"></div>
          <div className="container">
            <div className="hero-inner">
              <div className="hero-content">
                <div className="hero-badge"><span className="badge-dot"></span>Crafting Digital Excellence Since 2020</div>
                <h1 className="hero-title">
                  We build software<br />
                  <span className="grad">that actually ships.</span>
                </h1>
                <p className="hero-sub">
                  AxiraTech is a software agency building web platforms, AI tools and enterprise systems for teams that need it done right — from first sketch to production.
                </p>
                <div className="hero-ctas">
                  <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">Book a Free Discovery Call <div className="icon-circle"><ArrowRight /></div></a>
                  <a href="#estimate" className="btn-secondary">Get a Project Estimate <div className="icon-circle"><ArrowRight /></div></a>
                </div>
                <a href="#portfolio" className="text-link">or see our work <ArrowRight /></a>
              </div>
              <div className="hero-visual">
                <div className="hero-3d"><canvas id="hero-canvas" aria-hidden="true"></canvas></div>
                <HeroTerminal />
              </div>
            </div>
          </div>
          <div className="scroll-ind"><div className="scroll-line"></div></div>
        </section>

        {/* ════════════════════════ CLIENT STRIP ════════════════════════ */}
        <div className="clients">
          <div className="container">
            <p className="clients-label">Selected work for</p>
            <ul className="clients-list">
              {clients.map(c => <li key={c}>{c}</li>)}
            </ul>
          </div>
        </div>

        {/* ════════════════════════ STATS ════════════════════════ */}
  <div className="stats-band">
    <div className="container">
      <div className="stats-grid">
        <div className="fi fi-d1"><div className="stat-num" data-t="50">50+</div><div className="stat-lbl">Projects Delivered</div></div>
        <div className="fi fi-d2"><div className="stat-num">2-week</div><div className="stat-lbl">Sprints</div></div>
        <div className="fi fi-d3"><div className="stat-num">2020</div><div className="stat-lbl">Building Since</div></div>
        <div className="fi fi-d4"><div className="stat-num">30 days</div><div className="stat-lbl">Post-Launch Support</div></div>
      </div>
    </div>
  </div>

        {/* ════════════════════════ PORTFOLIO ════════════════════════ */}
        <section id="portfolio" className="sec">
          <div className="container">
            <div className="sec-hdr fi">
              <div className="sec-tag"><span>/</span>Our Work</div>
              <h2 className="sec-title">Projects That <span className="g">Inspire</span></h2>
              <p className="sec-sub">A curated selection of products we've built — spanning healthcare, AI, enterprise, and beyond.</p>
              <div className="divider"></div>
            </div>
            <div className="port-grid">
              {projects.map((p, i) => (
                <article key={p.slug} className={`proj-card fi fi-d${(i % 2) + 1}`}>
                  <div className="proj-shots">
                    <ProjectFrame p={p} />
                    {p.mobile && (
                      <div className="proj-phone">
                        <Image src={p.mobile} alt={`${p.title} on a phone`} fill sizes="180px" />
                      </div>
                    )}
                  </div>
                  <div className="proj-info">
                    <div className="proj-cat" style={p.accent ? { ['--cat' as string]: p.accent } : undefined}>{p.category}</div>
                    <h3 className="proj-title">{p.title}</h3>
                    <p className="proj-desc">{p.desc}</p>
                    {p.metrics && p.metrics.length > 0 && (
                      <ul className="proj-metrics">{p.metrics.map(m => <li key={m}>{m}</li>)}</ul>
                    )}
                    <div className="proj-foot">
                      <div className="proj-techs">{p.techs.map(t => <span key={t} className="tch">{t}</span>)}</div>
                      <a href={p.href} target="_blank" rel="noopener noreferrer" className="proj-link">Visit Site <ArrowUpRight /></a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <div className="cta-band">
          <div className="container cta-inner fi">
            <p><strong>Have something similar in mind?</strong> Tell us about it on a free 30-minute call.</p>
            <div className="cta-actions">
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">Book a Free Discovery Call</a>
              <a href="#estimate" className="btn-secondary">Get a Project Estimate</a>
            </div>
          </div>
        </div>

        {/* ════════════════════════ SERVICES (BENTO) ════════════════════════ */}
        <section id="services" className="sec">
          <div className="container">
            <div className="sec-hdr fi">
              <div className="sec-tag"><span>/</span>What We Do</div>
              <h2 className="sec-title">Services That Drive <span className="g">Results</span></h2>
              <p className="sec-sub">From concept to deployment, we provide end-to-end software development services tailored to your needs.</p>
              <div className="divider"></div>
            </div>
            <div className="bento">
              {services.map((s, i) => (
                <div key={s.id} className={`svc-card bento-${s.id}${s.featured ? ' bento-featured' : ''} fi fi-d${(i % 3) + 1}`}>
                  <div className="svc-icon">{serviceIcons[s.id]}</div>
                  <h3 className="svc-title">{s.title}</h3>
                  <p className="svc-desc">{s.desc}</p>
                  {s.features && (
                    <ul className="svc-features">
                      {s.features.map(f => <li key={f.name}><strong>{f.name}</strong><span>{f.text}</span></li>)}
                    </ul>
                  )}
                  <div className="svc-chips">{s.chips.map(c => <span key={c} className="chip">{c}</span>)}</div>
                  {s.featured && <div className="bento-glow" aria-hidden="true" />}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ════════════════════════ PROCESS ════════════════════════ */}
        <section id="process" className="sec">
          <div className="container">
            <div className="sec-hdr fi">
              <div className="sec-tag"><span>/</span>How We Work</div>
              <h2 className="sec-title">Our <span className="g">Process</span></h2>
              <p className="sec-sub">A proven development methodology that delivers quality products on time and within budget.</p>
              <div className="divider"></div>
            </div>
            <ol className="proc-row fi">
              {processSteps.map(x => (
                <li key={x.n} className="proc-step">
                  <span>{x.n}</span>
                  <h3>{x.title}</h3>
                  <p>{x.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ════════════════════════ ENGAGEMENT MODELS ════════════════════════ */}
        <section id="engagement" className="sec">
          <div className="container">
            <div className="sec-hdr fi">
              <div className="sec-tag"><span>/</span>Ways to Work With Us</div>
              <h2 className="sec-title">Engagement <span className="g">Models</span></h2>
              <p className="sec-sub">Pick what fits your stage. Not sure which? We'll help you choose on a free call.</p>
              <div className="divider"></div>
            </div>
            <div className="eng-grid fi">
              {engagements.map(e => (
                <article key={e.title} className="eng-card">
                  <h3>{e.title}</h3>
                  <p>{e.best}</p>
                  <ul>{e.points.map(x => <li key={x}>{x}</li>)}</ul>
                  <a href="#contact" className="btn-secondary" data-enquiry={e.title}>{e.cta}</a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ════════════════════════ ESTIMATE ════════════════════════ */}
        <section id="estimate" className="sec">
          <div className="container">
            <div className="sec-hdr fi">
              <div className="sec-tag"><span>/</span>Plan Your Build</div>
              <h2 className="sec-title">How long will <span className="g">your project</span> take?</h2>
              <p className="sec-sub">Answer three quick questions for a ballpark timeline, then send it straight to us.</p>
              <div className="divider"></div>
            </div>
            <div className="fi"><Estimator /></div>
          </div>
        </section>

        {/* ════════════════════════ TESTIMONIALS ════════════════════════ */}
  {SHOW_TESTIMONIALS && <section id="testimonials">
    <div className="container">
      <div className="sec-hdr fi">
        <div className="sec-tag"><span>/</span>Client Love</div>
        <h2 className="sec-title">What Our <span className="g">Clients Say</span></h2>
        <div className="divider"></div>
      </div>
      <div className="testi-grid">
        <div className="testi-card fi fi-d1">
          <div className="stars">★★★★★</div>
          <p className="testi-quote">"AxiraTech transformed our vision into a world-class platform. Their attention to detail and technical depth is unmatched. Delivery was on time and the quality exceeded our expectations."</p>
          <div className="testi-author">
            <div className="testi-avatar">R</div>
            <div><div className="testi-name">Rahul Sharma</div><div className="testi-role">CTO, DelveInsight</div></div>
          </div>
        </div>
        <div className="testi-card fi fi-d2">
          <div className="stars">★★★★★</div>
          <p className="testi-quote">"Working with AxiraTech was a game-changer. They didn't just build features — they understood our healthcare domain deeply and built something our users genuinely love."</p>
          <div className="testi-author">
            <div className="testi-avatar">M</div>
            <div><div className="testi-name">Dr. Maya Patel</div><div className="testi-role">Founder, The Medical League</div></div>
          </div>
        </div>
        <div className="testi-card fi fi-d3">
          <div className="stars">★★★★★</div>
          <p className="testi-quote">"The ITDL platform they built handles thousands of documents daily with zero downtime. Their DevOps setup is bulletproof and their code is clean, maintainable, and well-documented."</p>
          <div className="testi-author">
            <div className="testi-avatar">A</div>
            <div><div className="testi-name">Alex Thompson</div><div className="testi-role">Product Lead, ITDL</div></div>
          </div>
        </div>
      </div>
    </div>
  </section>}

        {/* ════════════════════════ ABOUT ════════════════════════ */}
  <section id="about" className="sec">
    <div className="container">
      <div className="about-solo about-text fi">
        <div className="sec-tag about-tag"><span>/</span>About AxiraTech</div>
        <h2>Software built to be <span style={{"color":"var(--cyan)"}}>used</span></h2>
        <p>AxiraTech builds web platforms, AI tools and enterprise systems. We start with what your users need to get done, then design, build and launch it with you.</p>
        <p>You see working progress every sprint, and you talk directly to the people writing the code.</p>
        <div className="about-btns">
            <a href="#services" className="btn-primary" style={{"padding":"12px 26px","fontSize":"14px"}}>Our Services</a>
            <a href="#portfolio" className="btn-secondary" style={{"padding":"12px 26px","fontSize":"14px"}}>View Portfolio</a>
          </div>
      </div>
    </div>
  </section>

        {/* ════════════════════════ TECH STACK ════════════════════════ */}
        <section id="techstack" className="sec">
          <div className="container">
            <div className="sec-hdr fi">
              <div className="sec-tag"><span>/</span>Technologies</div>
              <h2 className="sec-title">Our <span className="g">Tech Stack</span></h2>
              <p className="sec-sub">Modern, battle-tested tools — and what we actually use each one for.</p>
            </div>
            <div className="fi"><TechExplorer /></div>
          </div>
        </section>

        {/* ════════════════════════ TEAM ════════════════════════ */}
        <section id="team" className="sec">
          <div className="container">
            <div className="sec-hdr fi">
              <div className="sec-tag"><span>/</span>Who You'll Work With</div>
              <h2 className="sec-title">Talk directly to <span className="g">the founder</span></h2>
              <div className="divider"></div>
            </div>
            <div className="team-grid fi">
              {team.map(m => (
                <figure key={m.name} className="team-card">
                  {m.photo ? (
                    <Image src={m.photo} alt={m.name} width={96} height={96} className="team-photo" />
                  ) : (
                    <div className="team-avatar" aria-hidden="true">{m.name.charAt(0)}</div>
                  )}
                  {m.note && <blockquote>{m.note}</blockquote>}
                  <figcaption>
                    <strong>{m.name}</strong>
                    {m.role && <span>{m.role}</span>}
                    {m.linkedin && (
                      <a href={m.linkedin} target="_blank" rel="noopener noreferrer" className="team-link" aria-label={`${m.name} on LinkedIn`}>
                        <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></svg>
                        LinkedIn
                      </a>
                    )}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ════════════════════════ FAQ ════════════════════════ */}
  <section id="faq" className="sec">
    <div className="container">
      <div className="sec-hdr fi">
        <div className="sec-tag"><span>/</span>FAQ</div>
        <h2 className="sec-title">Frequently Asked <span className="g">Questions</span></h2>
        <p className="sec-sub">Everything you need to know before starting a project with us.</p>
        <div className="divider"></div>
      </div>
      <div className="faq-list fi">
        <details className="faq-item">
          <summary className="faq-q">How long does it take to build a custom web application?</summary>
          <p className="faq-a">Timelines vary by complexity. A typical MVP takes 6–12 weeks; full-scale enterprise platforms can take 4–6 months. We work in 2-week agile sprints with continuous delivery, so you see progress from week one.</p>
        </details>
        <details className="faq-item">
          <summary className="faq-q">What technologies does AxiraTech specialize in?</summary>
          <p className="faq-a">We specialize in React, Next.js, Node.js, TypeScript, Python, PostgreSQL, MongoDB, AWS, Docker, and Kubernetes. We also build AI-powered solutions using OpenAI, LangChain, and TensorFlow.</p>
        </details>
        <details className="faq-item">
          <summary className="faq-q">Do you work with startups or only established companies?</summary>
          <p className="faq-a">Both. We partner with early-stage startups who need an experienced technical co-founder as well as enterprise teams scaling existing products. Our engagement models are flexible to match your stage.</p>
        </details>
        <details className="faq-item">
          <summary className="faq-q">How do I start a project with AxiraTech?</summary>
          <p className="faq-a">Fill out our contact form or email {EMAIL}. We will schedule a free 30-minute discovery call to understand your goals, then provide a detailed proposal within 48 hours.</p>
        </details>
        <details className="faq-item">
          <summary className="faq-q">Do you provide post-launch support and maintenance?</summary>
          <p className="faq-a">Yes. Every project includes 30 days of post-launch support. We also offer ongoing maintenance, monitoring, and feature development retainers for teams who need a long-term technical partner.</p>
        </details>
        <details className="faq-item">
          <summary className="faq-q">Can AxiraTech integrate AI into my existing product?</summary>
          <p className="faq-a">Absolutely. We specialize in embedding AI — including LLMs, computer vision, and predictive analytics — into existing products and workflows to create measurable business value.</p>
        </details>
      </div>
    </div>
  </section>

        {/* ════════════════════════ CONTACT ════════════════════════ */}
  <section id="contact">
    <div className="container">
      <div className="sec-hdr fi">
        <div className="sec-tag"><span>/</span>Get In Touch</div>
        <h2 className="sec-title">Start Your <span className="g">Next Project</span></h2>
        <p className="sec-sub">Ready to build something extraordinary? Let's talk about your vision.</p>
        <div className="divider"></div>
      </div>
      <div className="contact-wrap fi">
        <div className="contact-card">
          <div className="contact-inner">
            <div className="contact-left">
              <h3>Let's Build Together</h3>
              <p>Whether you have a detailed brief or just a rough idea, we'd love to hear from you. Our team typically responds within 24 hours.</p>
              <div className="cinfo">
                <div className="cinfo-row">
                  <div className="cinfo-ico p">{uiIcons.mail}</div>
                  <div><div className="cinfo-lbl">Email</div><div className="cinfo-val"><a href={`mailto:${EMAIL}`} className="cinfo-link">{EMAIL}</a></div></div>
                </div>
                <div className="cinfo-row">
                  <div className="cinfo-ico c">{uiIcons.calendar}</div>
                  <div><div className="cinfo-lbl">Schedule a Call</div><div className="cinfo-val"><a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="cinfo-link">Book a free 30-min discovery call</a></div></div>
                </div>
                <div className="cinfo-row">
                  <div className="cinfo-ico g">{uiIcons.pin}</div>
                  <div><div className="cinfo-lbl">Location</div><div className="cinfo-val">Remote-first · Worldwide</div></div>
                </div>
              </div>
            </div>
            <div>
              <form id="contactForm">
                <div className="fld"><label htmlFor="cf-name">Your Name</label><input id="cf-name" name="name" autoComplete="name" type="text" placeholder="John Smith" required /></div>
                <div className="fld"><label htmlFor="cf-email">Email Address</label><input id="cf-email" name="email" autoComplete="email" type="email" placeholder="john@company.com" required /></div>
                <div className="fld">
                  <label htmlFor="cf-service">Project Type</label>
                  <select id="cf-service" name="service">
                    <option value="">Select a service...</option>
                    <option>Web Development</option>
                    <option>Mobile App</option>
                    <option>AI / ML Solution</option>
                    <option>UI/UX Design</option>
                    <option>Cloud & DevOps</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="fld"><label htmlFor="cf-message">About Your Project</label><textarea id="cf-message" name="message" placeholder="Describe your project, goals, and timeline..." required></textarea></div>
                <div className="hp" aria-hidden="true"><label>Website<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label></div>
                {recaptcha?.version === 'v2' && <div id="recaptcha-box" className="rc-box"></div>}
                <button type="submit" className="btn-primary" style={{"width":"100%","justifyContent":"center","marginTop":"8px"}} id="submitBtn">Send Message <div className="icon-circle"><svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg></div></button>
              {recaptcha && (
                  <p className="rc-note">
                    Protected by reCAPTCHA. Google's <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a> and <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer">Terms of Service</a> apply.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

      </main>

      <div className="mobile-cta">
        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">Book a Free Call</a>
        <a href="#estimate" className="btn-secondary">Get Estimate</a>
      </div>

        {/* ════════════════════════ FOOTER ════════════════════════ */}
  <footer>
    <div className="container">
      <div className="foot-grid">
        <div>
          <a href="#" className="logo" style={{"fontSize":"26px"}} aria-label="AxiraTech home"><Image src="/logo-mark.png" alt="" width={44} height={44} className="logo-mark" />AxiraTech</a>
          <p className="foot-brand-desc">Building world-class software for ambitious teams. From idea to impact — we're with you every step of the way.</p>
          <div className="socials">
            <a href={LINKEDIN_COMPANY} className="social" target="_blank" rel="noopener noreferrer" aria-label="AxiraTech on LinkedIn" title="LinkedIn">
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></svg>
            </a>
          </div>
        </div>
        <div className="foot-col">
          <h4>Services</h4>
          <ul>
            <li><a href="#services">Web Development</a></li>
            <li><a href="#services">Mobile Apps</a></li>
            <li><a href="#services">AI & ML</a></li>
            <li><a href="#services">Cloud & DevOps</a></li>
            <li><a href="#services">UI/UX Design</a></li>
          </ul>
        </div>
        <div className="foot-col">
          <h4>Company</h4>
          <ul>
            <li><a href="#portfolio">Portfolio</a></li>
            <li><a href="#process">Our Process</a></li>
            <li><a href="#engagement">Engagement Models</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#techstack">Tech Stack</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
        <div className="foot-col">
          <h4>Portfolio</h4>
          <ul>
            <li><a href="https://itdl.app/sign-in" target="_blank" rel="noopener noreferrer">ITDL</a></li>
            <li><a href="https://themedicalleague.com/" target="_blank" rel="noopener noreferrer">The Medical League</a></li>
            <li><a href="https://bookmyclinicslot.com/" target="_blank" rel="noopener noreferrer">BookMyClinicSlot</a></li>
            <li><a href="https://www.delveinsight.com/" target="_blank" rel="noopener noreferrer">DelveInsight</a></li>
          </ul>
        </div>
      </div>
      <div className="foot-bottom">
        <span>© 2026 AxiraTech. All rights reserved.</span>
      </div>
    </div>
  </footer>
    </>
  );
}

