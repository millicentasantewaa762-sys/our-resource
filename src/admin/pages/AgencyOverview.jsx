import { AgencyPageHeader } from '../components/AgencyPageHeader.jsx'
import { DemoLabel, StatusBadge } from '../../components/common.jsx'
import { BarChart, ChartCard } from '../../components/ChartCard.jsx'
import { categories, shortCategory, statuses } from '../../utils/constants.js'
import { relativeDate } from '../../utils/helpers.js'
import { useEcoTrace } from '../../useEcoTrace.js'
import { Activity, ArrowRight, CheckCircle2, ChevronRight, ClipboardList, Clock3, Eye, FileText, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

export function AgencyOverview() {
  const { data } = useEcoTrace()
  const pending = data.reports.filter((r) => r.status === 'Submitted').length
  const reviewing = data.reports.filter((r) => r.status === 'Under Review').length
  const verified = data.reports.filter((r) => r.status === 'Verified').length
  const resolved = data.reports.filter((r) => r.status === 'Resolved').length
  return <><AgencyPageHeader eyebrow="AGENCY OVERVIEW" title="Good morning, reviewer." description="A clear view of community submissions and environmental demonstration data."><DemoLabel /></AgencyPageHeader>
    <div className="agency-alert"><ShieldCheck size={17} /><span>Review community observations with care. Risk indicators and simulated measurements are not proof of illegal activity.</span><Link to="/about">Read our principles <ArrowRight size={13} /></Link></div>
    <div className="dashboard-stat-grid">{[
      ['Total reports', data.reports.length, <ClipboardList />, 'All submissions'],
      ['Pending review', pending, <Clock3 />, 'Awaiting initial review'],
      ['Under review', reviewing, <Eye />, 'Currently being assessed'],
      ['Verified', verified, <ShieldCheck />, 'Human-reviewed records'],
      ['Resolved', resolved, <CheckCircle2 />, 'Cases marked resolved'],
      ['Monitoring sites', data.sites.length, <Activity />, 'Simulated demonstration sites'],
    ].map(([title, value, icon, note]) => <div className="dashboard-stat" key={title}><div className="stat-card-head"><span>{title}</span><i>{icon}</i></div><strong>{value}</strong><small>{note}</small></div>)}</div>
    <div className="agency-chart-grid"><ChartCard title="Report submissions" subtitle="Current records grouped by status"><BarChart data={statuses.map((status) => ({ label: status, value: data.reports.filter((r) => r.status === status).length }))} /></ChartCard><ChartCard title="Reports by category" subtitle="Community observations by topic"><BarChart data={categories.map((category) => ({ label: shortCategory(category), value: data.reports.filter((r) => r.category === category).length }))} /></ChartCard></div>
    <div className="agency-lower-grid"><section className="agency-panel"><div className="panel-heading"><div><h2>Recent submissions</h2><p>Latest community reports for review</p></div><Link to="/agency/reports">View all <ArrowRight size={14} /></Link></div><div className="recent-admin-list">{data.reports.slice(0, 5).map((report) => <Link to={`/agency/reports/${report.id}`} key={report.id} className="recent-admin-item"><span className="report-mini-icon"><FileText size={16} /></span><span className="recent-admin-copy"><strong>{report.title}</strong><small>{report.id} · {report.community}, {report.region}</small></span><StatusBadge status={report.status} /><ChevronRight size={15} /></Link>)}</div></section><section className="agency-panel"><div className="panel-heading"><div><h2>Latest activity</h2><p>Recent actions in the workspace</p></div><Link to="/agency/activity">Activity log <ArrowRight size={14} /></Link></div><div className="activity-mini-list">{data.activities.slice(0, 5).map((a) => <div className="activity-mini" key={a.id}><span><Activity size={14} /></span><div><strong>{a.description}</strong><small>{a.actor} · {relativeDate(a.createdAt)}</small></div></div>)}</div>    <div className="priority-summary"><div className="eyebrow">REVIEW QUEUE</div><div><strong>{pending + reviewing}</strong><span>reports need attention</span></div><Link to="/agency/reports">Open review queue <ArrowRight size={14} /></Link></div></section></div>
  </>
}
