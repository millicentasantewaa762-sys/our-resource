import { Brand, ToastHost } from '../../components/common.jsx'
import { notify } from '../../utils/helpers.js'
import { useEcoTrace } from '../../useEcoTrace.js'
import { Link, NavLink, Navigate, Outlet, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { Activity, BarChart3, Bell, ChevronDown, ChevronRight, ClipboardList, Clock3, LogOut, Menu, Settings, ShieldCheck, TrendingUp } from 'lucide-react'

export function ProtectedRoute({ children }) {
  const { admin } = useEcoTrace()
  return admin ? children : <Navigate to="/agency/login" replace />
}

export function AgencyLayout() {
  const { admin, logout } = useEcoTrace()
  const [navOpen, setNavOpen] = useState(false)
  const location = useLocation()
  const title = agencyNav.find((item) => item.end ? location.pathname === item.path : location.pathname.startsWith(item.path))?.label || (location.pathname.includes('settings') ? 'Settings' : 'Case details')
  return <div className="agency-shell">
    <aside className={`agency-sidebar ${navOpen ? 'agency-nav-open' : ''}`}><div className="agency-brand"><Brand /><span>AGENCY WORKSPACE</span></div><div className="agency-profile"><div className="agency-avatar">EA</div><div><strong>Environmental Agency</strong><span>Demonstration workspace</span></div><ChevronDown size={15} /></div><div className="agency-nav-label">WORKSPACE</div><nav>{agencyNav.map(({ label, path, icon: Icon, end }) => <NavLink onClick={() => setNavOpen(false)} key={path} to={path} end={end} className={({ isActive }) => isActive ? 'agency-link agency-link-active' : 'agency-link'}><Icon size={17} />{label}</NavLink>)}</nav><div className="agency-nav-label agency-management-label">MANAGEMENT</div><nav><NavLink onClick={() => setNavOpen(false)} to="/agency/settings" className={({ isActive }) => isActive ? 'agency-link agency-link-active' : 'agency-link'}><Settings size={17} />Settings</NavLink></nav><div className="agency-sidebar-bottom"><div className="agency-support"><span><ShieldCheck size={16} /></span><div><strong>Responsible review</strong><p>Reports are observations until reviewed by authorised staff.</p></div></div><button className="agency-logout" onClick={() => { logout(); notify('You have been signed out.') }}><LogOut size={16} /> Sign out</button></div></aside>
    <div className="agency-main"><header className="agency-topbar"><button className="agency-menu-button" onClick={() => setNavOpen(!navOpen)} aria-label="Open agency navigation"><Menu size={19} /></button><div className="breadcrumbs"><Link to="/agency">Agency</Link><ChevronRight size={14} /><span>{title}</span></div><div className="agency-top-actions"><span className="workspace-pill"><span /> DEMO WORKSPACE</span><button className="agency-icon-btn" title="No new notifications" aria-label="Notifications"><Bell size={18} /><i /></button><div className="top-user"><span>EA</span><div><strong>{admin?.name || 'Agency Administrator'}</strong><small>Administrator</small></div></div></div></header><main className="agency-content"><Outlet /></main><ToastHost /></div>
  </div>
}

const agencyNav = [
  { label: 'Overview', path: '/agency', icon: BarChart3, end: true },
  { label: 'Incident reports', path: '/agency/reports', icon: ClipboardList },
  { label: 'Environmental monitoring', path: '/agency/monitoring', icon: Activity },
  { label: 'Analytics', path: '/agency/analytics', icon: TrendingUp },
  { label: 'Activity history', path: '/agency/activity', icon: Clock3 },
]
