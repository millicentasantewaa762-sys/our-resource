import { AgencyPageHeader } from '../components/AgencyPageHeader.jsx'
import { DemoLabel } from '../../components/common.jsx'
import { formatDate } from '../../utils/helpers.js'
import { useEcoTrace } from '../../useEcoTrace.js'
import { Activity, Clock3 } from 'lucide-react'
import { Link } from 'react-router-dom'

export function ActivityPage() {
  const { data } = useEcoTrace()
  const reportNames = Object.fromEntries(data.reports.map((r) => [r.id, r.title]))
  const activities = [...data.activities].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  return <><AgencyPageHeader eyebrow="AUDIT TRAIL" title="Activity history" description="A chronological record of administrative actions and case updates."><DemoLabel /></AgencyPageHeader><div className="agency-panel"><div className="panel-heading"><div><h2>Workspace activity</h2><p>{activities.length} recorded administrative actions</p></div><Clock3 size={18} /></div>{activities.length ? <div className="activity-feed">{activities.map((item) => <div className="activity-feed-row" key={item.id}><span className="activity-feed-icon"><Activity size={16} /></span><div><strong>{item.description}</strong><p>{item.reportId ? <Link to={`/agency/reports/${item.reportId}`}>{item.reportId} · {reportNames[item.reportId] || 'Report'}</Link> : 'Workspace action'}</p><small>{item.actor} · {formatDate(item.createdAt, { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</small></div><span className="activity-type">{item.type}</span></div>)}</div> : <div className="empty-state"><Clock3 size={24} /><h3>No activity yet</h3><p>Administrative actions will appear here when recorded.</p></div>}</div></>
}
