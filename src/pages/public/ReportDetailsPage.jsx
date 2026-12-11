import { MapGraphic, NotFound, StatusBadge } from '../../components/common.jsx'
import { formatDate, notify, relativeDate, useHeroFallback } from '../../utils/helpers.js'
import { Link, useParams } from 'react-router-dom'
import { useEcoTrace } from '../../useEcoTrace.js'
import { useState } from 'react'
import { ArrowLeft, ArrowRight, CircleAlert, Clock3, ExternalLink, MapPin, MessageCircle, ShieldCheck } from 'lucide-react'

export function ReportDetailsPage() {
  const { id } = useParams()
  const { data, addComment } = useEcoTrace()
  const report = data.reports.find((r) => r.id === id)
  const comments = data.comments.filter((c) => c.reportId === id).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  const updates = data.updates?.[id] || []
  const history = (data.caseHistory[id] || []).filter((item) => item.type !== 'internal-note')
  const [name, setName] = useState('')
  const [comment, setComment] = useState('')
  if (!report) return <><NotFound /></>
  const submitComment = (event) => {
    event.preventDefault()
    if (name.trim().length < 2 || comment.trim().length < 5) { notify('Please enter a display name and a comment of at least 5 characters.', 'error'); return }
    addComment(id, name.trim().slice(0, 50), comment.trim().slice(0, 500))
    setComment('')
    notify('Your comment has been added.')
  }
  return <><div className="wrap page-wrap detail-wrap">
    <Link className="back-link" to="/reports"><ArrowLeft size={15} /> Back to reports</Link>
    <div className="detail-header"><div><div className="eyebrow">{report.id} · COMMUNITY REPORT</div><h1>{report.title}</h1><div className="detail-meta"><span><MapPin size={15} /> {report.community}, {report.district}, {report.region}</span><span><Clock3 size={15} /> Submitted {formatDate(report.createdAt)}</span></div></div><StatusBadge status={report.status} /></div>
    <div className="notice-banner"><ShieldCheck size={18} /><div><strong>Community observation—not a confirmed incident.</strong><span>This report has a public status shown above. Only authorised reviewers can make official case decisions.</span></div></div>
    <div className="detail-grid"><div className="detail-main">
      <section className="content-card"><div className="card-kicker">{report.category}</div><h2>What was observed</h2><p className="report-description">{report.description}</p><div className="detail-facts"><div><span>Observed on</span><strong>{formatDate(report.observedAt)}</strong></div><div><span>Reported</span><strong>{formatDate(report.createdAt)}</strong></div><div><span>Location</span><strong>{report.community}, {report.region}</strong></div></div></section>
      {report.evidence?.length > 0 && <section className="content-card"><div className="card-title-row"><div><div className="eyebrow">SUBMITTED MATERIAL</div><h2>Evidence provided</h2></div></div><div className="evidence-grid">{report.evidence.map((src, index) => <a href={src} target="_blank" rel="noreferrer" key={`${src}-${index}`}><img src={src} onError={useHeroFallback} alt={`Submitted supporting material ${index + 1}`} /><span><ExternalLink size={14} /> View image</span></a>)}</div><p className="small-note">Images are submitted by users and have not necessarily been independently verified.</p></section>}
      <section className="content-card">
        <div className="eyebrow">PUBLIC UPDATES</div><h2>Case updates</h2>
        {updates.length ? <div className="timeline">{updates.map((u) => <div className="timeline-item" key={u.id}><span className="timeline-point" /><div><strong>Official update</strong><p>{u.text}</p><small>{formatDate(u.createdAt)} · {u.actor}</small></div></div>)}</div> : <div className="soft-empty">No public updates have been recorded yet.</div>}
      </section>
      <section className="content-card"><div className="card-title-row"><div><div className="eyebrow">COMMUNITY DISCUSSION</div><h2>Comments <span className="count-pill">{comments.length}</span></h2></div></div><form className="comment-form" onSubmit={submitComment}><label className="field-label">Display name<input value={name} onChange={(e) => setName(e.target.value)} maxLength={50} placeholder="How should we refer to you?" required /></label><label className="field-label">Your comment<textarea value={comment} onChange={(e) => setComment(e.target.value)} maxLength={500} rows={3} placeholder="Share a respectful, relevant comment…" required /></label><div className="form-end"><span>{comment.length}/500 characters</span><button className="button button-primary" type="submit"><MessageCircle size={15} /> Add comment</button></div></form><div className="comments-list">{comments.map((c) => <div className="comment-item" key={c.id}><div className="avatar">{c.name.slice(0, 1).toUpperCase()}</div><div><div className="comment-name">{c.name}<span>{relativeDate(c.createdAt)}</span></div><p>{c.text}</p></div></div>)}</div></section>
    </div><aside className="detail-aside"><div className="content-card"><div className="eyebrow">LOCATION</div><h3>Reported area</h3><div className="location-mini-map"><MapGraphic reports={[report]} /></div><p><MapPin size={14} /> {report.community}, {report.district}</p><span className="small-note">Approximate coordinates · {report.lat.toFixed(3)}, {report.lng.toFixed(3)}</span><Link className="text-link" to="/map">Explore on map <ArrowRight size={14} /></Link></div>
      <div className="content-card"><div className="eyebrow">REPORT TIMELINE</div><h3>Submission history</h3><div className="timeline">{history.map((item) => <div className="timeline-item" key={item.id}><span className="timeline-point" /><div><strong>{item.status || (item.type === 'submitted' ? 'Report submitted' : item.type)}</strong><p>{item.note}</p><small>{formatDate(item.createdAt)} · {item.actor}</small></div></div>)}</div></div>
      <div className="aside-disclaimer"><CircleAlert size={17} /><p>EcoTrace Ghana supports reporting and review. It does not determine criminal responsibility.</p></div>
    </aside></div>
  </div></>
}
