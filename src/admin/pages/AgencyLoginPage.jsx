import { Brand, ToastHost } from '../../components/common.jsx'
import { useEcoTrace } from '../../useEcoTrace.js'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { Activity, ArrowLeft, ArrowRight, CircleAlert, ClipboardList, ShieldCheck } from 'lucide-react'

export function AgencyLoginPage() {
  const { admin, login } = useEcoTrace()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  if (admin) return <Navigate to="/agency" replace />
  const submit = (event) => {
    event.preventDefault()
    if (!login(email, password)) { setError('Email or password is incorrect. Please try again.'); return }
    navigate('/agency', { replace: true })
  }
  return <div className="login-shell"><div className="login-side"><Brand inverse /><div className="login-message"><div className="eyebrow eyebrow-light">AGENCY WORKSPACE</div><h1>Environmental stewardship, supported by information.</h1><p>An agency workspace for authorised personnel to review community submissions and monitor case progress.</p><div className="login-points"><span><ShieldCheck size={16} /> Restricted agency access</span><span><ClipboardList size={16} /> Review reports responsibly</span><span><Activity size={16} /> Maintain transparent records</span></div></div><span className="login-side-note">ECOTRACE GHANA · DEMONSTRATION PORTAL</span></div>
    <div className="login-main"><Link to="/" className="login-back"><ArrowLeft size={15} /> Return to public platform</Link><div className="login-card"><span className="login-symbol"><ShieldCheck size={23} /></span><div className="eyebrow">AUTHORISED ACCESS</div><h2>Agency sign in</h2><p>Sign in with your demonstration administrator account.</p><form onSubmit={submit}><label className="field-label">Email address<input type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@agency.gov.gh" /></label><label className="field-label">Password<input type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" /></label>{error && <div className="login-error" role="alert"><CircleAlert size={15} />{error}</div>}<button type="submit" className="button button-primary login-submit">Sign in <ArrowRight size={16} /></button></form><div className="credentials-note"><strong>Demo credentials</strong><span>admin@ecotrace.gh</span><span>EcoTrace@2026</span></div><p className="security-warning"><CircleAlert size={14} /> Browser-based demo authentication only. Not production security.</p></div></div><ToastHost /></div>
}
