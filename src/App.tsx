import { useEffect, useMemo, useState, type FormEvent } from 'react'
import {
  IconArrowDown,
  IconArrowRight,
  IconArrowUpRight,
  IconCheck,
  IconChevronDown,
  IconCircleCheck,
  IconClose,
  IconLeaf,
  IconMapPin,
  IconMenu,
  IconRecycle,
  IconShield,
  IconVoucher,
} from './Icons'
import { circularFlow, partners, pilotSites, rollout } from './data'

const filters = ['All', 'Districts', 'Zero-Foot Print', 'Zoomlion'] as const
type Filter = (typeof filters)[number]

function Brand({ light = false }: { light?: boolean }) {
  return (
    <a className={`brand${light ? ' brand-light' : ''}`} href="#top" aria-label="EURVEN Ghana home">
      <img
        className="brand-logo"
        src="/brand/eurven-ghana.png"
        alt="EURVEN Ghana"
        width={light ? 72 : 62}
        height={light ? 72 : 62}
        decoding="async"
        loading={light ? 'lazy' : 'eager'}
      />
    </a>
  )
}

function useScrollReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('[data-reveal]')
    if (!elements.length) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

function App() {
  const [filter, setFilter] = useState<Filter>('All')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const visibleSites = useMemo(
    () => (filter === 'All' ? pilotSites : pilotSites.filter((site) => site.group === filter)),
    [filter]
  )

  useScrollReveal()

  function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      <header className="site-header" id="top">
        <div className="container nav-wrap">
          <Brand />
          <button
            className="menu-toggle"
            aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <IconClose /> : <IconMenu />}
          </button>
          <nav className={mobileOpen ? 'nav-links nav-open' : 'nav-links'} aria-label="Main navigation">
            <a href="#how" onClick={() => setMobileOpen(false)}>How it works</a>
            <a href="#sites" onClick={() => setMobileOpen(false)}>Pilot sites</a>
            <a href="#partners" onClick={() => setMobileOpen(false)}>Partners</a>
            <a href="#rollout" onClick={() => setMobileOpen(false)}>Rollout</a>
            <a href="#impact" onClick={() => setMobileOpen(false)}>Impact</a>
            <a className="button button-small button-dark" href="#partner" onClick={() => setMobileOpen(false)}>
              Partner with us <IconArrowUpRight size={15} />
            </a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero">
          <div className="hero-pattern" aria-hidden="true" />
          <div className="container hero-grid">
            <div className="hero-copy hero-enter">
              <div className="eyebrow">
                <span className="eyebrow-dot" /> Ghana Recycling Project <span className="eyebrow-sep">/</span> Pilot phase
              </div>
              <h1>
                Turn plastic<br />
                <em>into value.</em>
              </h1>
              <p className="hero-lede">
                A new way to recycle in Ghana. Bring empty PET bottles to a Greeny GDO eco-compactor, help keep our streets and drains clear, and earn rewards through <strong>Bottles 4 Cash.</strong>
              </p>
              <div className="hero-actions">
                <a className="button button-lime" href="#sites">
                  Find a pilot site <IconArrowRight size={17} />
                </a>
                <a className="button button-outline" href="#partner">
                  Host a machine <IconArrowUpRight size={16} />
                </a>
              </div>
              <div className="hero-note">
                <span className="note-avatars" aria-hidden="true">
                  <i>EV</i>
                  <i>B4C</i>
                  <i>GH</i>
                </span>
                <span>
                  A community-powered pilot<br />
                  <b>Across Accra &amp; Tema</b>
                </span>
              </div>
            </div>

            <aside className="hero-photo hero-enter-delayed" aria-label="EURVEN Ghana Greeny GDO eco-compactor">
              <div className="hero-photo-frame">
                <img
                  src="/images/greenygdo-machine.jpg"
                  alt="EURVEN Ghana Greeny GDO solar eco-compactor"
                  width={380}
                  height={507}
                  fetchPriority="high"
                  decoding="async"
                />
                <div className="hero-photo-caption">
                  <span className="caption-dot" />
                  <span>GREENY GDO · 10 PILOT UNITS</span>
                </div>
              </div>
            </aside>
          </div>
          <a className="scroll-cue" href="#snapshot">
            <IconArrowDown size={15} /> Scroll to explore
          </a>
        </section>

        <section className="snapshot" id="snapshot">
          <div className="container snapshot-grid" data-reveal>
            <div className="snapshot-label">
              <span className="section-kicker">THE PILOT AT A GLANCE</span>
              <b>
                Small actions.<br />
                Lasting impact.
              </b>
            </div>
            <div className="snapshot-item">
              <span className="snapshot-icon"><IconRecycle size={19} /></span>
              <b>10</b>
              <span>Greeny GDO<br />eco-compactors</span>
            </div>
            <div className="snapshot-item">
              <span className="snapshot-icon"><IconShield size={19} /></span>
              <b>3</b>
              <span>Partner networks<br /><small>Districts · ZFP · Zoomlion</small></span>
            </div>
            <div className="snapshot-item">
              <span className="snapshot-icon"><IconVoucher size={19} /></span>
              <b>Instant</b>
              <span>Reward vouchers<br />for participants</span>
            </div>
            <div className="snapshot-item">
              <span className="snapshot-icon"><IconLeaf size={19} /></span>
              <b>Monthly</b>
              <span>Environmental<br />impact tracking</span>
            </div>
          </div>
        </section>

        <section className="section how-section" id="how">
          <div className="container">
            <div className="section-heading" data-reveal>
              <div>
                <span className="section-kicker">BOTTLES 4 CASH</span>
                <h2>
                  Three steps.<br />
                  <em>One better habit.</em>
                </h2>
              </div>
              <p>
                Recycling should feel simple. Bring your empty PET bottles to a participating Greeny GDO unit and let the machine do the rest.
              </p>
            </div>

            <div className="steps-grid">
              {[
                {
                  n: '01',
                  title: 'Insert',
                  text: 'Deposit empty PET plastic bottles into a Greeny GDO unit.',
                  tag: 'EMPTY PET ONLY',
                  icon: <IconArrowDown size={22} />,
                },
                {
                  n: '02',
                  title: 'Recycle',
                  text: 'Automated optical recognition checks and compacts each bottle.',
                  tag: 'SMART RECOGNITION',
                  icon: <IconRecycle size={22} />,
                },
                {
                  n: '03',
                  title: 'Earn',
                  text: 'Receive a printed receipt or voucher for cash rewards or partner incentives.',
                  tag: 'ON-THE-SPOT',
                  icon: <IconVoucher size={22} />,
                },
              ].map((step, i) => (
                <article
                  className={`step-card step-${i + 1}`}
                  key={step.n}
                  data-reveal
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <div className="step-card-head">
                    <span className="step-number">{step.n}</span>
                    <span className="step-icon">{step.icon}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                  <div className="step-bottom">
                    <span>{step.tag}</span>
                    <IconArrowUpRight size={16} />
                  </div>
                </article>
              ))}
            </div>

            <div className="flow-wrap" data-reveal>
              <div className="flow-title">
                <span>THE BIGGER PICTURE</span>
                <b>5-step circular flow</b>
              </div>
              <div className="flow-track">
                {circularFlow.map((step, i) => (
                  <div className="flow-node" key={step}>
                    <span className="flow-index">0{i + 1}</span>
                    <span>{step}</span>
                    {i < circularFlow.length - 1 && <IconArrowRight className="flow-arrow" size={16} />}
                  </div>
                ))}
              </div>
            </div>

            <div className="accepted-row" data-reveal>
              <span className="accepted-label">WHAT GOES IN</span>
              <div className="accepted">
                <IconCircleCheck size={17} /> Empty PET bottles
              </div>
              <span className="accepted-divider" />
              <span className="accepted-label">PLEASE LEAVE OUT</span>
              <div className="not-accepted">Glass · cans · full bottles · other plastics</div>
            </div>
          </div>
        </section>

        <section className="sites-section section" id="sites">
          <div className="container">
            <div className="section-heading sites-heading" data-reveal>
              <div>
                <span className="section-kicker">FIND YOUR NEAREST DROP</span>
                <h2>
                  Local action,<br />
                  <em>starts here.</em>
                </h2>
              </div>
              <p>
                Explore the ten planned pilot units across district, collection, and hosting partner networks. Site details will be updated as locations are confirmed.
              </p>
            </div>

            <div className="sites-toolbar" data-reveal>
              <div className="filter-tabs" role="group" aria-label="Filter pilot sites">
                {filters.map((item) => (
                  <button
                    key={item}
                    className={filter === item ? 'filter active' : 'filter'}
                    onClick={() => setFilter(item)}
                    aria-pressed={filter === item}
                  >
                    {item}
                    <span>{item === 'All' ? 10 : pilotSites.filter((site) => site.group === item).length}</span>
                  </button>
                ))}
              </div>
              <span className="site-count">
                <IconMapPin size={15} /> {visibleSites.length} pilot {visibleSites.length === 1 ? 'site' : 'sites'}
              </span>
            </div>

            <div className="site-grid">
              {visibleSites.map((site) => (
                <article className={`site-card${site.featured ? ' site-featured' : ''}`} key={site.id}>
                  <div className="site-card-top">
                    <span className="unit-id">UNIT / {site.id}</span>
                    <span className="status"><i /> Coming soon</span>
                  </div>
                  <div className="site-pin"><IconMapPin size={18} /></div>
                  <h3>{site.name}</h3>
                  <p className="site-area">{site.area}</p>
                  <div className="site-card-bottom">
                    <span>{site.detail}</span>
                    <span className="site-group">{site.group}</span>
                  </div>
                </article>
              ))}
            </div>

            <div className="sites-footnote" data-reveal>
              <span className="footnote-mark">i</span> Only the AbCMA flagship location is confirmed in the public project brief. Remaining location names and addresses will be added when available.
            </div>
          </div>
        </section>

        <section className="partners-section section" id="partners">
          <div className="container">
            <div className="partners-top" data-reveal>
              <div>
                <span className="section-kicker">ONE SHARED MISSION</span>
                <h2>
                  Good things happen<br />
                  <em>when we work together.</em>
                </h2>
              </div>
              <p>
                A connected ecosystem bringing technology, local knowledge, and collection operations together to make recycling more accessible.
              </p>
            </div>

            <div className="partner-grid">
              {partners.map((partner, i) => (
                <article
                  className={`partner-card partner-${i}`}
                  key={partner.name}
                  data-reveal
                  style={{ transitionDelay: `${i * 70}ms` }}
                >
                  <div className="partner-card-head">
                    <span className="partner-mark">{partner.mark}</span>
                    <span className="partner-index">0{i + 1} / 04</span>
                  </div>
                  <span className="partner-region">{partner.region}</span>
                  <h3>{partner.name}</h3>
                  <p>{partner.role}</p>
                  <div className="partner-line" />
                </article>
              ))}
            </div>

            <div className="assembly-strip" data-reveal>
              <span className="assembly-icon"><IconShield size={21} /></span>
              <div>
                <span className="section-kicker">MUNICIPAL PILOT PARTNER</span>
                <b>
                  Ablekuma Central Municipal Assembly <i>(AbCMA)</i>
                </b>
              </div>
              <span className="assembly-location">
                <IconMapPin size={15} /> Lartebiokorshie, Accra
              </span>
            </div>
          </div>
        </section>

        <section className="rollout-section section" id="rollout">
          <div className="container rollout-grid">
            <div className="rollout-intro" data-reveal>
              <span className="section-kicker">FROM PLAN TO PARTICIPATION</span>
              <h2>
                Built with care.<br />
                <em>Ready for change.</em>
              </h2>
              <p>Every step of the rollout is designed to connect communities with convenient recycling infrastructure.</p>
              <a className="text-link" href="#partner">
                Get involved <IconArrowRight size={16} />
              </a>
              <div className="rollout-card">
                <div className="rollout-card-badges">
                  <img src="/brand/ghana-recycling-project.png" alt="Ghana Recycling Project" width={48} height={48} loading="lazy" decoding="async" />
                  <img src="/brand/bottles-4-cash.png" alt="Bottles 4 Cash" width={48} height={48} loading="lazy" decoding="async" />
                </div>
                <div className="rollout-card-meta">
                  <span>PILOT DEPLOYMENT</span>
                  <b>10 Greeny GDO units</b>
                  <small>Accra &amp; Tema rollout</small>
                </div>
              </div>
            </div>

            <div className="roadmap" data-reveal>
              {rollout.map((item, i) => (
                <div className={`roadmap-item${i === rollout.length - 1 ? ' roadmap-last' : ''}`} key={item.number}>
                  <span className="roadmap-num">{item.number}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                  <span className="roadmap-status">{i === 0 ? 'IN PROGRESS' : 'UP NEXT'}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="impact-section section" id="impact">
          <div className="impact-pattern" aria-hidden="true" />
          <div className="container impact-content">
            <div className="impact-heading" data-reveal>
              <span className="section-kicker">MEASURE WHAT MATTERS</span>
              <h2>
                Progress you<br />
                <em>can see.</em>
              </h2>
              <p>
                We’re building a shared picture of the change communities make together. Public reporting will grow as the pilot gets underway.
              </p>
            </div>
            <div className="impact-grid">
              {[
                { label: 'PET bottles deposited', unit: 'BOTTLES', icon: <IconRecycle size={16} /> },
                { label: 'Plastic recovered', unit: 'KG DIVERTED', icon: <IconLeaf size={16} /> },
                { label: 'Community recyclers', unit: 'PEOPLE', icon: <IconVoucher size={16} /> },
                { label: 'District participation', unit: 'DISTRICTS', icon: <IconMapPin size={16} /> },
              ].map((item, i) => (
                <div
                  className="impact-card"
                  key={item.label}
                  data-reveal
                  style={{ transitionDelay: `${i * 70}ms` }}
                >
                  <div className="impact-card-top">
                    <span>{item.icon}</span>
                    <IconArrowUpRight size={15} />
                  </div>
                  <strong>—</strong>
                  <span className="impact-unit">{item.unit}</span>
                  <span className="impact-label">{item.label}</span>
                  <span className="impact-pending"><i /> Reporting begins at launch</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="partner-cta section" id="partner">
          <div className="container cta-grid">
            <div className="cta-copy" data-reveal>
              <span className="section-kicker">LET’S MAKE ROOM FOR RECYCLING</span>
              <h2>
                Host a machine.<br />
                <em>Make a difference.</em>
              </h2>
              <p>
                Are you a district assembly, business, campus, or waste partner? Tell us how you’d like to take part in the next phase of Bottles 4 Cash.
              </p>
              <div className="cta-contact">
                <span className="contact-icon"><IconMapPin size={18} /></span>
                <span>
                  <small>FLAGSHIP RECYCLE POINT</small>
                  <b>Lartebiokorshie, Accra</b>
                  <a href="tel:+233303944046">0303 944 046</a>
                </span>
              </div>
            </div>

            <div className="form-card" data-reveal>
              <div className="form-title">
                <div>
                  <span className="section-kicker">PARTNER ENQUIRY</span>
                  <h3>Start a conversation.</h3>
                </div>
                <span className="form-step">01 <i>—</i> 01</span>
              </div>
              {submitted ? (
                <div className="form-success" role="status">
                  <span><IconCheck size={24} /></span>
                  <h3>Thanks for reaching out.</h3>
                  <p>
                    Your enquiry is ready. Connect with the project team at{' '}
                    <a href="mailto:info@abcma.gov.gh">info@abcma.gov.gh</a> to continue the conversation.
                  </p>
                  <button className="text-link" onClick={() => setSubmitted(false)}>
                    Send another enquiry <IconArrowRight size={16} />
                  </button>
                </div>
              ) : (
                <form onSubmit={submitInquiry}>
                  <label>
                    Organization name
                    <input name="organization" placeholder="Your organization" required />
                  </label>
                  <div className="form-two">
                    <label>
                      Contact person
                      <input name="contact" placeholder="Full name" required />
                    </label>
                    <label>
                      Email or phone
                      <input name="contactMethod" placeholder="How can we reach you?" required />
                    </label>
                  </div>
                  <label>
                    Organization type
                    <span className="select-wrap">
                      <select name="organizationType" defaultValue="" required>
                        <option value="" disabled>Select a category</option>
                        <option>District Assembly</option>
                        <option>Corporate Sponsor</option>
                        <option>Retail Location</option>
                        <option>Waste Partner</option>
                        <option>University or Campus</option>
                      </select>
                      <IconChevronDown size={16} />
                    </span>
                  </label>
                  <label>
                    How would you like to get involved?
                    <textarea name="message" rows={3} placeholder="Tell us a little about your interest..." required />
                  </label>
                  <button className="button button-dark form-submit" type="submit">
                    Send partner enquiry <IconArrowRight size={17} />
                  </button>
                  <p className="form-privacy">
                    Enquiries are reviewed by the EURVEN Ghana &amp; AbCMA pilot coordination team.
                  </p>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-main">
            <div className="footer-brand">
              <Brand light />
              <p>Turning everyday PET recycling into measurable community value across Ghana.</p>
              <div className="footer-initiative">
                <img src="/brand/ghana-recycling-project.png" alt="Ghana Recycling Project" width={64} height={64} loading="lazy" decoding="async" />
                <img src="/brand/bottles-4-cash.png" alt="Bottles 4 Cash" width={64} height={64} loading="lazy" decoding="async" />
              </div>
            </div>

            <div className="footer-col">
              <span>EXPLORE</span>
              <a href="#how">How it works</a>
              <a href="#sites">Pilot sites</a>
              <a href="#partners">Our partners</a>
              <a href="#rollout">Rollout roadmap</a>
              <a href="#impact">Community impact</a>
            </div>

            <div className="footer-col">
              <span>GET INVOLVED</span>
              <a href="#partner">Host a machine</a>
              <a href="mailto:info@abcma.gov.gh">Partner enquiry</a>
              <a href="tel:+233303944046">0303 944 046</a>
            </div>

            <div className="footer-flagship">
              <span>FLAGSHIP PILOT SITE</span>
              <b>AbCMA Recycle Point</b>
              <p>Ablekuma Central Municipal Assembly<br />Lartebiokorshie, Accra</p>
              <a className="footer-flagship-link" href="mailto:info@abcma.gov.gh">
                info@abcma.gov.gh <IconArrowUpRight size={14} />
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} EURVEN Ghana. Ghana Recycling Project.</span>
            <span>
              Made for a cleaner tomorrow <IconLeaf size={15} />
            </span>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
