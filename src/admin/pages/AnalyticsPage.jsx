import { AgencyPageHeader } from '../components/AgencyPageHeader.jsx'
import { DemoLabel } from '../../components/common.jsx'
import { categories, regionList, shortCategory, statuses } from '../../utils/constants.js'
import { BarChart, ChartCard } from '../../components/ChartCard.jsx'
import { useEcoTrace } from '../../useEcoTrace.js'
import { useState } from 'react'
import { ShieldCheck, SlidersHorizontal } from 'lucide-react'

export function AnalyticsPage() {
  const { data } = useEcoTrace()
  const [range, setRange] = useState('All time')
  const [category, setCategory] = useState('All categories')
  const [now] = useState(() => Date.now())
  const filtered = data.reports.filter((r) => (category === 'All categories' || r.category === category) && (range === 'All time' || now - new Date(r.createdAt).getTime() <= (range === '30 days' ? 30 : 90) * 86400000))
  const trend = Object.values(filtered.reduce((groups, report) => {
    const date = new Date(report.createdAt)
    const label = date.toLocaleDateString('en-GB', { month: 'short', year: '2-digit' })
    groups[label] ||= { label, date: new Date(date.getFullYear(), date.getMonth(), 1), value: 0 }
    groups[label].value += 1
    return groups
  }, {})).sort((a, b) => a.date - b.date)
  return <><AgencyPageHeader eyebrow="DATA & TRENDS" title="Analytics overview" description="Explore report patterns in the current demonstration dataset."><DemoLabel /></AgencyPageHeader><div className="analytics-filters"><span><SlidersHorizontal size={16} /> Filters</span><label className="field-label compact-select"><select value={range} onChange={(e) => setRange(e.target.value)}><option>All time</option><option>90 days</option><option>30 days</option></select></label><label className="field-label compact-select"><select value={category} onChange={(e) => setCategory(e.target.value)}><option>All categories</option>{categories.map((x) => <option key={x}>{x}</option>)}</select></label><span className="filtered-count">{filtered.length} reports in selection</span></div><div className="dashboard-stat-grid analytics-stat-grid">{[['Reports', filtered.length], ['Pending review', filtered.filter((r) => r.status === 'Submitted').length], ['Verified', filtered.filter((r) => r.status === 'Verified').length], ['Resolved', filtered.filter((r) => r.status === 'Resolved').length]].map(([label, value]) => <div className="dashboard-stat" key={label}><span>{label}</span><strong>{value}</strong><small>Filtered demonstration records</small></div>)}</div><div className="agency-chart-grid"><ChartCard title="Reports over time" subtitle="Monthly count · selected filters"><BarChart data={trend} /></ChartCard><ChartCard title="Reports by category" subtitle="Updates with selected filters"><BarChart data={categories.map((c) => ({ label: shortCategory(c), value: filtered.filter((r) => r.category === c).length }))} /></ChartCard><ChartCard title="Report status distribution" subtitle="Current official status labels"><BarChart data={statuses.map((s) => ({ label: s, value: filtered.filter((r) => r.status === s).length }))} /></ChartCard><ChartCard title="Reports by region" subtitle="Geographic distribution of selected records"><BarChart data={regionList.map((region) => ({ label: region, value: filtered.filter((r) => r.region === region).length }))} /></ChartCard><ChartCard title="Risk indicator distribution" subtitle="Assessed demonstration records only"><BarChart data={['Low', 'Moderate', 'High', 'Critical'].map((level) => ({ label: level, value: filtered.filter((r) => r.riskScore != null && (level === 'Critical' ? r.riskScore >= 80 : level === 'High' ? r.riskScore >= 60 && r.riskScore < 80 : level === 'Moderate' ? r.riskScore >= 35 && r.riskScore < 60 : r.riskScore < 35)).length }))} /></ChartCard></div><div className="agency-panel analytics-note"><ShieldCheck size={17} /><p>Analytics are calculated from stored demonstration reports. Risk classifications are prioritisation signals only—not proof of environmental harm or criminal activity.</p></div></>
}
