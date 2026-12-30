import { useMemo, useState, type FormEvent } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, CircleCheck, Factory, Leaf, MapPin, Menu, Recycle, ShieldCheck, Sparkles, X } from 'lucide-react'
import { circularFlow, partners, pilotSites, rollout } from './data'

const filters = ['All', 'Districts', 'Zero-Foot Print', 'Zoomlion'] as const
type Filter = typeof filters[number]

function Brand({ light = false }: { light?: boolean }) {
  return <a className={`brand${light ? ' brand-light' : ''}`} href="#top" aria-label="EURVEN Ghana home">
    <img className="brand-logo" src="/brand/eurven-ghana.png" alt="EURVEN Ghana" />
  </a>
}

function App() {
  const [filter, setFilter] = useState<Filter>('All')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const visibleSites = useMemo(() => filter === 'All' ? pilotSites : pilotSites.filter(site => site.group === filter), [filter])

  function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return <>
    <header className="site-header" id="top">
      <div className="container nav-wrap">
        <Brand />
        <button className="menu-toggle" aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X /> : <Menu />}</button>
        <nav className={mobileOpen ? 'nav-links nav-open' : 'nav-links'} aria-label="Main navigation">
          <a href="#how" onClick={() => setMobileOpen(false)}>How it works</a><a href="#sites" onClick={() => setMobileOpen(false)}>Pilot sites</a><a href="#partners" onClick={() => setMobileOpen(false)}>Partners</a><a href="#rollout" onClick={() => setMobileOpen(false)}>Rollout</a><a href="#impact" onClick={() => setMobileOpen(false)}>Impact</a>
          <a className="button button-small button-dark" href="#partner" onClick={() => setMobileOpen(false)}>Partner with us <ArrowUpRight size={15} /></a>
        </nav>
      </div>
    </header>

    <main>
      <section className="hero">
        <div className="hero-pattern" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> Ghana Recycling Project <span className="eyebrow-sep">/</span> Pilot phase</div>
            <h1>Turn plastic<br /><em>into value.</em></h1>
            <p className="hero-lede">A new way to recycle in Ghana. Bring empty PET bottles to a Greeny GDO eco-compactor, help keep our streets and drains clear, and earn rewards through <strong>Bottles 4 Cash.</strong></p>
            <div className="hero-actions"><a className="button button-lime" href="#sites">Find a pilot site <ArrowRight size={17} /></a><a className="button button-outline" href="#partner">Host a machine <ArrowUpRight size={16} /></a></div>
            <div className="hero-note"><span className="note-avatars"><i>G</i><i>♻</i><i>GH</i></span><span>A community-powered pilot<br /><b>Across Accra & Tema</b></span></div>
          </div>
          <aside className="hero-visual" aria-label="Bottles 4 Cash pilot overview">
            <div className="machine-topbar">
              <span className="machine-wordmark">GREENY <b>GDO</b></span>
              <span className="pilot-phase"><i /> PILOT PHASE</span>
            </div>
            <div className="machine-slot"><span>INSERT EMPTY PET BOTTLES</span><div className="slot-mouth" /></div>
            <div className="machine-display">
              <div className="pilot-card-head">
                <div><span className="pilot-card-kicker">THE RECYCLING LOOP</span><strong>Bottles 4 Cash</strong></div>
              </div>
              <div className="pilot-card-content">
                <div className="pilot-logo-box"><span>DROP · RECYCLE · EARN</span><img src="/brand/bottles-4-cash.png" alt="Bottles 4 Cash logo" /></div>
                <ol className="pilot-steps">
                  <li><span className="pilot-step-number">01</span><div><b>Insert</b><small>Empty PET bottles</small></div><ArrowRight size={15} /></li>
                  <li><span className="pilot-step-number">02</span><div><b>Recycle</b><small>Machine checks & compacts</small></div><ArrowRight size={15} /></li>
                  <li><span className="pilot-step-number">03</span><div><b>Earn</b><small>Get your reward voucher</small></div><Check size={15} /></li>
                </ol>
              </div>
              <div className="pilot-card-footer"><div className="pilot-total"><strong>10</strong><span>Greeny GDO<br />eco-compactors</span></div><span className="pilot-footer-divider" /><span className="pilot-area"><MapPin size={16} /> Accra & Tema</span></div>
            </div>
            <div className="machine-plinth" aria-hidden="true"><span /><span /></div>
          </aside>
        </div>
        <a className="scroll-cue" href="#snapshot"><ArrowDown size={15} /> Scroll to explore</a>
      </section>

      <section className="snapshot" id="snapshot"><div className="container snapshot-grid">
        <div className="snapshot-label"><span className="section-kicker">THE PILOT AT A GLANCE</span><b>Small actions.<br />Lasting impact.</b></div>
        <div className="snapshot-item"><span className="snapshot-icon"><Recycle size={19} /></span><b>10</b><span>Greeny GDO<br />eco-compactors</span></div>
        <div className="snapshot-item"><span className="snapshot-icon"><ShieldCheck size={19} /></span><b>3</b><span>Partner networks<br /><small>Districts · ZFP · Zoomlion</small></span></div>
        <div className="snapshot-item"><span className="snapshot-icon"><Sparkles size={19} /></span><b>Instant</b><span>Reward vouchers<br />for participants</span></div>
        <div className="snapshot-item"><span className="snapshot-icon"><Leaf size={19} /></span><b>Monthly</b><span>Environmental<br />impact tracking</span></div>
      </div></section>

      <section className="section how-section" id="how"><div className="container">
        <div className="section-heading"><div><span className="section-kicker">BOTTLES 4 CASH</span><h2>Three steps.<br /><em>One better habit.</em></h2></div><p>Recycling should feel simple. Bring your empty PET bottles to a participating Greeny GDO unit and let the machine do the rest.</p></div>
        <div className="steps-grid">
          {[{ n: '01', title: 'Insert', text: 'Deposit empty PET plastic bottles into a Greeny GDO unit.', icon: <ArrowDown /> }, { n: '02', title: 'Recycle', text: 'Automated optical recognition checks and compacts each bottle.', icon: <Recycle /> }, { n: '03', title: 'Earn', text: 'Receive a printed receipt or voucher for cash rewards or partner incentives.', icon: <Sparkles /> }].map((step, i) => <article className={`step-card step-${i + 1}`} key={step.n}><div className="step-card-head"><span className="step-number">{step.n}</span><span className="step-icon">{step.icon}</span></div><h3>{step.title}</h3><p>{step.text}</p><div className="step-bottom"><span>{i === 0 ? 'EMPTY PET ONLY' : i === 1 ? 'SMART RECOGNITION' : 'ON-THE-SPOT'}</span><ArrowUpRight size={16} /></div></article>)}
        </div>
        <div className="flow-wrap"><div className="flow-title"><span>THE BIGGER PICTURE</span><b>5-step circular flow</b></div><div className="flow-track">{circularFlow.map((step, i) => <div className="flow-node" key={step}><span className="flow-index">0{i + 1}</span><span>{step}</span>{i < circularFlow.length - 1 && <ArrowRight className="flow-arrow" size={16} />}</div>)}</div></div>
        <div className="accepted-row"><span className="accepted-label">WHAT GOES IN</span><div className="accepted"><CircleCheck size={17} /> Empty PET bottles</div><span className="accepted-divider" /><span className="accepted-label">PLEASE LEAVE OUT</span><div className="not-accepted">Glass · cans · full bottles · other plastics</div></div>
      </div></section>

      <section className="sites-section section" id="sites"><div className="container">
        <div className="section-heading sites-heading"><div><span className="section-kicker">FIND YOUR NEAREST DROP</span><h2>Local action,<br /><em>starts here.</em></h2></div><p>Explore the ten planned pilot units across district, collection, and hosting partner networks. Site details will be updated as locations are confirmed.</p></div>
        <div className="sites-toolbar"><div className="filter-tabs" role="group" aria-label="Filter pilot sites">{filters.map(item => <button key={item} className={filter === item ? 'filter active' : 'filter'} onClick={() => setFilter(item)} aria-pressed={filter === item}>{item}<span>{item === 'All' ? 10 : pilotSites.filter(site => site.group === item).length}</span></button>)}</div><span className="site-count"><MapPin size={15} /> {visibleSites.length} pilot {visibleSites.length === 1 ? 'site' : 'sites'}</span></div>
        <div className="site-grid">{visibleSites.map(site => <article className={`site-card${site.featured ? ' site-featured' : ''}`} key={site.id}><div className="site-card-top"><span className="unit-id">UNIT / {site.id}</span><span className="status"><i /> Coming soon</span></div><div className="site-pin"><MapPin size={18} /></div><h3>{site.name}</h3><p className="site-area">{site.area}</p><div className="site-card-bottom"><span>{site.detail}</span><span className="site-group">{site.group}</span></div></article>)}</div>
        <div className="sites-footnote"><span className="footnote-mark">i</span> Only the AbCMA flagship location is confirmed in the public project brief. Remaining location names and addresses will be added when available.</div>
      </div></section>

      <section className="partners-section section" id="partners"><div className="container"><div className="partners-top"><div><span className="section-kicker">ONE SHARED MISSION</span><h2>Good things happen<br /><em>when we work together.</em></h2></div><p>A connected ecosystem bringing technology, local knowledge, and collection operations together to make recycling more accessible.</p></div>
        <div className="partner-grid">{partners.map((partner, i) => <article className={`partner-card partner-${i}`} key={partner.name}><div className="partner-card-head"><span className="partner-mark">{partner.mark}</span><span className="partner-index">0{i + 1} / 04</span></div><span className="partner-region">{partner.region}</span><h3>{partner.name}</h3><p>{partner.role}</p><div className="partner-line" /></article>)}</div>
        <div className="assembly-strip"><span className="assembly-icon"><ShieldCheck size={21} /></span><div><span className="section-kicker">MUNICIPAL PILOT PARTNER</span><b>Ablekuma Central Municipal Assembly <i>(AbCMA)</i></b></div><span className="assembly-location"><MapPin size={15} /> Lartebiokorshie, Accra</span></div>
      </div></section>

      <section className="rollout-section section" id="rollout"><div className="container rollout-grid"><div className="rollout-intro"><span className="section-kicker">FROM PLAN TO PARTICIPATION</span><h2>Built with care.<br /><em>Ready for change.</em></h2><p>Every step of the rollout is designed to connect communities with convenient recycling infrastructure.</p><a className="text-link" href="#partner">Get involved <ArrowRight size={16} /></a><div className="roadmap-stamp"><Factory size={24} /><span>GREENY<br /><b>GDO</b></span></div></div><div className="roadmap">{rollout.map((item, i) => <div className={`roadmap-item${i === rollout.length - 1 ? ' roadmap-last' : ''}`} key={item.number}><span className="roadmap-num">{item.number}</span><div><h3>{item.title}</h3><p>{item.text}</p></div><span className="roadmap-status">{i === 0 ? 'IN PROGRESS' : 'UP NEXT'}</span></div>)}</div></div></section>

      <section className="impact-section section" id="impact"><div className="impact-pattern" aria-hidden="true" /><div className="container impact-content"><div className="impact-heading"><span className="section-kicker">MEASURE WHAT MATTERS</span><h2>Progress you<br /><em>can see.</em></h2><p>We’re building a shared picture of the change communities make together. Public reporting will grow as the pilot gets underway.</p></div><div className="impact-grid">{[{ label: 'PET bottles deposited', unit: 'BOTTLES', icon: <Recycle /> }, { label: 'Plastic recovered', unit: 'KG DIVERTED', icon: <Leaf /> }, { label: 'Community recyclers', unit: 'PEOPLE', icon: <Sparkles /> }, { label: 'District participation', unit: 'DISTRICTS', icon: <MapPin /> }].map(item => <div className="impact-card" key={item.label}><div className="impact-card-top"><span>{item.icon}</span><ArrowUpRight size={15} /></div><strong>—</strong><span className="impact-unit">{item.unit}</span><span className="impact-label">{item.label}</span><span className="impact-pending"><i /> Reporting begins at launch</span></div>)}</div></div></section>

      <section className="partner-cta section" id="partner"><div className="container cta-grid"><div className="cta-copy"><span className="section-kicker">LET’S MAKE ROOM FOR RECYCLING</span><h2>Host a machine.<br /><em>Make a difference.</em></h2><p>Are you a district assembly, business, campus, or waste partner? Tell us how you’d like to take part in the next phase of Bottles 4 Cash.</p><div className="cta-contact"><span className="contact-icon"><MapPin size={17} /></span><span><small>FLAGSHIP RECYCLE POINT</small><b>Lartebiokorshie, Accra</b><a href="tel:+233303944046">0303 944 046</a></span></div></div><div className="form-card"><div className="form-title"><div><span className="section-kicker">PARTNER ENQUIRY</span><h3>Start a conversation.</h3></div><span className="form-step">01 <i>—</i> 01</span></div>{submitted ? <div className="form-success" role="status"><span><Check size={24} /></span><h3>Thanks for reaching out.</h3><p>Your enquiry is ready. Connect with the project team at <a href="mailto:info@abcma.gov.gh">info@abcma.gov.gh</a> to continue the conversation.</p><button className="text-link" onClick={() => setSubmitted(false)}>Send another enquiry <ArrowRight size={16} /></button></div> : <form onSubmit={submitInquiry}><label>Organization name<input name="organization" placeholder="Your organization" required /></label><div className="form-two"><label>Contact person<input name="contact" placeholder="Full name" required /></label><label>Email or phone<input name="contactMethod" placeholder="How can we reach you?" required /></label></div><label>Organization type<span className="select-wrap"><select name="organizationType" defaultValue="" required><option value="" disabled>Select a category</option><option>District Assembly</option><option>Corporate Sponsor</option><option>Retail Location</option><option>Waste Partner</option><option>University or Campus</option></select><ChevronDown size={16} /></span></label><label>How would you like to get involved?<textarea name="message" rows={3} placeholder="Tell us a little about your interest..." required /></label><button className="button button-dark form-submit" type="submit">Send partner enquiry <ArrowRight size={17} /></button><p className="form-privacy">This demo confirms your enquiry in the browser. Contact details are not sent or stored.</p></form>}</div></div></section>
    </main>

    <footer className="footer"><div className="container"><div className="footer-main"><div className="footer-brand"><Brand light /><p>Turning everyday recycling<br />into community value.</p><div className="footer-initiative"><img src="/brand/ghana-recycling-project.png" alt="Ghana Recycling Project" /><img src="/brand/bottles-4-cash.png" alt="Bottles 4 Cash" /></div></div><div className="footer-links"><div><span>EXPLORE</span><a href="#how">How it works</a><a href="#sites">Pilot sites</a><a href="#partners">Our partners</a><a href="#impact">Community impact</a></div><div><span>GET INVOLVED</span><a href="#partner">Host a machine</a><a href="mailto:info@abcma.gov.gh">Partner enquiry</a><a href="tel:+233303944046">0303 944 046</a></div><div><span>FLAGSHIP SITE</span><p>AbCMA Recycle Point<br />Lartebiokorshie, Accra</p><a href="mailto:info@abcma.gov.gh">info@abcma.gov.gh <ArrowUpRight size={13} /></a></div></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} EURVEN Ghana. Ghana Recycling Project.</span><span>Made for a cleaner tomorrow <Leaf size={14} /></span></div></div></footer>
  </>
}

export default App
