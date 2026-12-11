import { NotFound, StatusBadge } from '../../components/common.jsx'
import { formatDate, notify } from '../../utils/helpers.js'
import { AgencyPageHeader, RiskChip } from '../components/AgencyPageHeader.jsx'
import { statuses } from '../../utils/constants.js'
import { Link, useParams } from 'react-router-dom'
import { useEcoTrace } from '../../useEcoTrace.js'
import { useState } from 'react'
import { ArrowLeft, Check, CircleAlert, Clock3, Globe2, Shield, ShieldCheck } from 'lucide-react'

export function AgencyReportDetailsPage() {
  const { id } = useParams()
  const { data, updateStatus, addCaseNote } = useEcoTrace()
  const report = data.reports.find((r) => r.id === id)
  const history = [...(data.caseHistory[id] || [])].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  const comments = data.comments.filter((c) => c.reportId === id)
  const [status, setStatus] = useState(report?.status || '')
  const [note, setNote] = useState('')
  const [publicUpdate, setPublicUpdate] = useState('')
  const [explanation, setExplanation] = useState('')
  if (!report) return <NotFound />
  const saveStatus = () => {
    updateStatus(id, status, explanation.trim())
    setExplanation('')
    notify('Report status updated and case history recorded.')
  }
  const saveNote = (isPublic) => {
    const value = isPublic ? publicUpdate : note
    if (value.trim().length < 5) { notify('Please enter at least 5 characters.', 'error'); return }
    addCaseNote(id, value.trim(), isPublic)
    isPublic ? setPublicUpdate('') : setNote('')
    notify(isPublic ? 'Public update recorded.' : 'Private case note saved.')
  }
  return <><Link to="/agency/reports" className="back-link agency-back"><ArrowLeft size={15} /> Incident reports</Link><AgencyPageHeader eyebrow={`${id} · CASE REVIEW`} title={report.title} description={`${report.community}, ${report.district}, ${report.region} · Submitted ${formatDate(report.createdAt)}`}><StatusBadge status={report.status} /></AgencyPageHeader>
    <div className="agency-alert"><ShieldCheck size={17} /><span>Risk indicators are decision-support information only. They do not confirm illegal activity or establish responsibility.</span></div>
    <div className="case-grid"><div className="case-main">
      <section className="agency-panel"><div className="panel-heading"><div><h2>Submitted observation</h2><p>{report.category}</p></div><span className="ref-number">{report.id}</span></div><p className="case-description">{report.description}</p><div className="case-info-grid"><div><span>Date observed</span><strong>{formatDate(report.observedAt)}</strong></div><div><span>Location</span><strong>{report.location || report.community}</strong></div><div><span>Reporter</span><strong>{report.reporter}</strong></div><div><span>Contact</span><strong>{report.contact || 'Not provided'}</strong></div><div><span>Coordinates</span><strong>{report.lat.toFixed(4)}, {report.lng.toFixed(4)}</strong></div><div><span>Record type</span><strong>{report.demonstration ? 'Demonstration record' : 'Community submission'}</strong></div></div>{report.evidence?.length > 0 && <div className="case-evidence">{report.evidence.map((src, i) => <img key={i} src={src} alt={`Evidence ${i + 1}`} />)}</div>}</section>
      <section className="agency-panel"><div className="panel-heading"><div><h2>Case history</h2><p>Chronological review and administrative actions</p></div><span className="count-pill">{history.length}</span></div><div className="timeline agency-timeline">{history.map((h) => <div className="timeline-item" key={h.id}><span className="timeline-point" /><div><div className="history-heading"><strong>{h.status || (h.type === 'internal-note' ? 'Private case note' : h.type === 'public-update' ? 'Public update' : h.type)}</strong>{h.status && <StatusBadge status={h.status} />}</div><p>{h.note || h.text}</p><small>{formatDate(h.createdAt, { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })} · {h.actor}</small></div></div>)}</div></section>
      <section className="agency-panel"><div className="panel-heading"><div><h2>Community comments</h2><p>Public discussion attached to this report</p></div><span className="count-pill">{comments.length}</span></div>{comments.length ? comments.map((c) => <div className="admin-comment" key={c.id}><strong>{c.name}<small>{formatDate(c.createdAt)}</small></strong><p>{c.text}</p></div>) : <div className="soft-empty">No public comments have been submitted.</div>}</section>
    </div><aside className="case-aside">
      <section className="agency-panel"><div className="panel-heading"><div><h2>Risk assessment</h2><p>Decision-support indicator · demonstration only</p></div></div>{report.riskScore == null ? <div className="risk-not-assessed"><Clock3 size={19} /><strong>Not assessed</strong><span>This community submission has not received a risk assessment.</span></div> : <><div className="risk-assessment"><div className="risk-score-ring"><strong>{report.riskScore}</strong><span>out of 100</span></div><div><RiskChip score={report.riskScore} /><p>Prioritisation aid only. Not proof of a confirmed incident.</p></div></div>      <div className="risk-factors"><strong>Assessment context</strong><span><Check size={14} /> Report category: {report.category}</span><span><Check size={14} /> Supporting images: {report.evidence?.length || 0}</span><span><CircleAlert size={14} /> Seeded indicator only; not based on validated environmental measurements</span></div></>}</section>
      <section className="agency-panel status-action"><div className="panel-heading"><div><h2>Update case status</h2><p>Changes are recorded in case history.</p></div></div><label className="field-label">Official status<select value={status} onChange={(e) => setStatus(e.target.value)}>{statuses.map((x) => <option key={x}>{x}</option>)}</select></label><label className="field-label">Optional explanation<textarea rows={3} maxLength={500} value={explanation} onChange={(e) => setExplanation(e.target.value)} placeholder="Add context for the case history" /></label><button className="button button-primary full-button" disabled={status === report.status} onClick={saveStatus}>Save status change</button></section>
      <section className="agency-panel"><div className="panel-heading"><div><h2>Private case note</h2><p>Visible to agency staff only</p></div><Shield size={16} /></div><textarea className="standalone-textarea" rows={3} maxLength={1000} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Add an internal note…" /><button className="button button-secondary full-button" onClick={() => saveNote(false)}>Add private note</button></section>
      <section className="agency-panel"><div className="panel-heading"><div><h2>Public update</h2><p>Visible on the public report page</p></div><Globe2 size={16} /></div><textarea className="standalone-textarea" rows={3} maxLength={1000} value={publicUpdate} onChange={(e) => setPublicUpdate(e.target.value)} placeholder="Share a clear, factual update…" /><button className="button button-secondary full-button" onClick={() => saveNote(true)}>Publish update</button></section>
    </aside></div>
  </>
}
