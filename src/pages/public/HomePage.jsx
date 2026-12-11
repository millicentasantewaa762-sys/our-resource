import { MapGraphic, ReportCard } from '../../components/common.jsx'
import { useEcoTrace } from '../../useEcoTrace.js'
import { Link } from 'react-router-dom'
import { Activity, ArrowRight, CircleAlert, Eye, Flag, Leaf, MapPin, ShieldCheck, Sprout } from 'lucide-react'

export function HomePage() {
  const { data } = useEcoTrace()
  const recent = data.reports.slice(0, 3)
  return <>
    <section className="hero">
      <div className="hero-photo" />
      <div className="hero-content wrap">
        <div className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> COMMUNITY-POWERED ENVIRONMENTAL CARE</div>
        <h1>Our environment<br />deserves to be <em>protected.</em></h1>
        <p>EcoTrace Ghana empowers communities to report environmental concerns, explore local information, and contribute to a more transparent approach to protecting Ghana's natural resources.</p>
        <div className="hero-actions"><Link className="button button-amber" to="/report"><Flag size={17} /> Report an incident <ArrowRight size={16} /></Link><Link className="button button-outline-light" to="/map"><MapPin size={16} /> Explore environmental map</Link></div>
        <div className="hero-footnote"><ShieldCheck size={16} /> Your observation matters. Every report is reviewed by people.</div>
      </div>
      <div className="hero-side-note"><span>01 / 04</span><span className="side-rule" /> SMALL OBSERVATIONS. MEANINGFUL CHANGE.</div>
    </section>
    <section className="intro-section wrap section-pad">
      <div className="intro-mark"><Sprout size={24} /></div>
      <div className="intro-copy"><div className="eyebrow">A CLEARER VIEW OF OUR ENVIRONMENT</div><h2>Better information.<br /><span>Stronger communities.</span></h2></div>
      <div className="intro-text"><p>Environmental protection starts with noticing change. EcoTrace Ghana brings community observations, public information and responsible follow-up into one accessible place.</p><Link className="text-link" to="/about">Learn about our approach <ArrowRight size={15} /></Link></div>
    </section>
    <section className="how-section">
      <div className="wrap section-pad"><div className="section-heading"><div><div className="eyebrow">HOW ECOTRACE GHANA WORKS</div><h2>From observation to action.</h2></div><p>Clear steps make it easier for communities and agencies to work together.</p></div>
        <div className="steps-grid">{[
          [<Flag />, '01', 'Report', 'Share what you observed, where it happened and when. A report is an important starting point—not a verdict.'],
          [<Eye />, '02', 'Review', 'Authorised reviewers examine submissions and available evidence before making official decisions.'],
          [<Activity />, '03', 'Monitor', 'Explore environmental information and follow public updates as more context becomes available.'],
        ].map(([icon, n, title, body]) => <div className="step-card" key={title}><div className="step-top"><span className="step-icon">{icon}</span><span>{n}</span></div><h3>{title}</h3><p>{body}</p><div className="step-line" /></div>)}</div>
      </div>
    </section>
    <section className="stats-band"><div className="wrap stats-inner"><div className="stats-heading"><div className="eyebrow eyebrow-light">THE ECOTRACE GHANA PLATFORM</div><h2>Information that helps<br />communities stay informed.</h2></div>
      <div className="stat-item"><strong>{data.reports.length}</strong><span>Reports in demo dataset</span></div><div className="stat-item"><strong>{data.sites.length}</strong><span>Demo monitoring sites</span></div><div className="stat-item"><strong>{data.reports.filter((r) => r.status === 'Resolved').length}</strong><span>Cases marked resolved</span></div>
    </div><div className="wrap stats-disclaimer"><CircleAlert size={14} /> Platform demonstration figures only. They are not verified national statistics.</div></section>
    <section className="map-preview-section wrap section-pad">
      <div className="preview-map-art"><MapGraphic reports={data.reports.slice(0, 8)} /><div className="map-preview-label"><span className="map-pulse" /> DEMONSTRATION LOCATIONS</div></div>
      <div className="preview-copy"><div className="eyebrow">EXPLORE THE MAP</div><h2>See the bigger picture,<br /><span>one place at a time.</span></h2><p>Explore community reports and clearly labelled demonstration monitoring sites across Ghana. Every marker includes context, not assumptions.</p><Link className="button button-primary" to="/map">Open environmental map <ArrowRight size={16} /></Link><div className="preview-legend"><span><i className="legend-dot green" /> Community reports</span><span><i className="legend-dot amber" /> Monitoring sites</span></div></div>
    </section>
    <section className="recent-section"><div className="wrap section-pad"><div className="section-heading"><div><div className="eyebrow">COMMUNITY OBSERVATIONS</div><h2>Recently shared reports.</h2></div><Link className="text-link" to="/reports">Browse all reports <ArrowRight size={15} /></Link></div><div className="reports-grid">{recent.map((report) => <ReportCard key={report.id} report={report} compact />)}</div><p className="small-note"><ShieldCheck size={14} /> Reports are citizen observations. Their presence does not indicate official verification.</p></div></section>
    <section className="cta-panel wrap"><div className="cta-icon"><Leaf size={24} /></div><div><div className="eyebrow eyebrow-light">YOUR COMMUNITY. YOUR ENVIRONMENT.</div><h2>Seen something that needs attention?</h2><p>Share a careful observation and help create a clearer picture.</p></div><Link className="button button-amber" to="/report">Make a report <ArrowRight size={16} /></Link></section>
  </>
}
