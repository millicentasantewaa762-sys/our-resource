import { relativeDate, statusClass } from '../utils/helpers.js'
import { useEffect, useState } from 'react'
import { ArrowRight, CheckCircle2, Clock3, Leaf, MapPin, Menu, Plus, Search, Shield, X } from 'lucide-react'
import { Link, NavLink, Outlet } from 'react-router-dom'

export function ToastHost() {
  const [toast, setToast] = useState(null)
  useEffect(() => {
    const handler = (event) => {
      setToast(event.detail)
      window.setTimeout(() => setToast(null), 3600)
    }
    window.addEventListener('ecotrace:toast', handler)
    return () => window.removeEventListener('ecotrace:toast', handler)
  }, [])
  return toast ? <div className={`toast toast-${toast.kind}`} role="status"><CheckCircle2 size={18} />{toast.message}<button aria-label="Dismiss notification" onClick={() => setToast(null)}><X size={15} /></button></div> : null
}

export function Brand({ inverse = false }) {
  return <Link className={`brand ${inverse ? 'brand-inverse' : ''}`} to="/" aria-label="EcoTrace Ghana home">
    <span className="brand-mark"><Leaf size={18} strokeWidth={2.2} /></span>
    <span>Eco<span>Trace</span> Ghana</span>
  </Link>
}

export function PublicLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const links = [['Explore Map', '/map'], ['Reports', '/reports'], ['Insights', '/insights'], ['Awareness', '/awareness'], ['About', '/about']]
  return <div className="public-shell">
    <header className="public-header">
      <div className="header-inner"><Brand />
        <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'public-nav nav-open' : 'public-nav'} aria-label="Main navigation">
          {links.map(([label, path]) => <NavLink key={path} to={path} onClick={() => setMenuOpen(false)} className={({ isActive }) => isActive ? 'nav-active' : ''}>{label}</NavLink>)}
          <Link className="button button-primary nav-cta" to="/report" onClick={() => setMenuOpen(false)}><Plus size={16} /> Report an Incident</Link>
        </nav>
      </div>
    </header>
    <main><Outlet /></main>
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand"><Brand inverse /><p>Protecting Our Environment.<br />One Report at a Time.</p><span className="demo-note">A civic technology demonstration for Ghana.</span></div>
        <div><h4>Explore</h4><Link to="/map">Environmental map</Link><Link to="/reports">Public reports</Link><Link to="/insights">Environmental insights</Link></div>
        <div><h4>Learn</h4><Link to="/awareness">Awareness library</Link><Link to="/about">About EcoTrace Ghana</Link><Link to="/report">Submit a report</Link></div>
        <div><h4>Important</h4><p>Community reports are observations and allegations until reviewed by authorised personnel.</p><Link className="agency-footer" to="/agency/login"><Shield size={14} /> Agency portal <ArrowRight size={13} /></Link></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} EcoTrace Ghana · Demonstration platform</span><span>Built for environmental awareness and transparency.</span></div>
    </footer>
    <ToastHost />
  </div>
}

export function PageIntro({ eyebrow, title, description, children }) {
  return <div className="page-intro"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p></div>{children}</div>
}

export function StatusBadge({ status }) {
  return <span className={`status-badge status-${statusClass(status)}`}><span />{status}</span>
}

export function DemoLabel({ children = 'Demonstration data' }) {
  return <span className="demo-label"><span />{children}</span>
}

export function ReportCard({ report, compact = false }) {
  return <article className={`report-card ${compact ? 'report-card-compact' : ''}`}>
    <div className="report-card-top"><span className="category-chip">{report.category}</span><StatusBadge status={report.status} /></div>
    <Link className="report-card-title" to={`/reports/${report.id}`}>{report.title}</Link>
    <p>{report.description}</p>
    <div className="report-card-meta"><span><MapPin size={14} />{report.community}, {report.region}</span><span><Clock3 size={14} />{relativeDate(report.createdAt)}</span></div>
    <div className="report-card-bottom"><span className="ref-number">{report.id}</span><Link to={`/reports/${report.id}`} className="text-link">View report <ArrowRight size={14} /></Link></div>
  </article>
}

export function MapGraphic({ reports = [] }) {
  const points = [[57, 34], [46, 45], [53, 54], [39, 62], [44, 37], [60, 69], [51, 26], [35, 51]]
  return <div className="ghana-graphic" aria-label="Illustrative map of report locations in Ghana">
    <svg viewBox="0 0 360 330" role="img" aria-label="Ghana outline with demonstration locations">
      <path className="ghana-outline" d="M92 20 L225 19 L241 42 L264 52 L251 81 L273 103 L265 134 L276 153 L260 179 L267 206 L246 230 L239 260 L222 289 L201 296 L192 275 L171 266 L156 241 L134 225 L128 198 L111 180 L116 153 L98 134 L104 105 L88 82 L103 57 Z" />
      <path className="ghana-river" d="M120 159 C150 146 170 170 188 160 S225 144 248 153" />
      {reports.slice(0, 8).map((report, index) => <g key={report.id} className="graphic-pin" transform={`translate(${points[index][0] * 3.6} ${points[index][1] * 3.3})`}><circle r="11" /><circle r="3" /></g>)}
      <text x="164" y="185" className="graphic-country">GHANA</text>
      <text x="48" y="306" className="graphic-sea">GULF OF GUINEA</text>
    </svg>
    <span className="map-place place-tarkwa">Tarkwa</span><span className="map-place place-obuasi">Obuasi</span><span className="map-place place-dunkwa">Dunkwa</span>
  </div>
}

export function NotFound() {
  return <div className="not-found"><span><Search size={24} /></span><div className="eyebrow">PAGE NOT FOUND</div><h1>We couldn't find that page.</h1><p>The link may be incorrect, or the page may have moved.</p><Link className="button button-primary" to="/">Return to EcoTrace Ghana <ArrowRight size={15} /></Link></div>
}
