import { lazy } from 'react'
import { DemoLabel, MapGraphic } from '../../components/common.jsx'
import { categories, regionList, statuses } from '../../utils/constants.js'
import { relativeDate } from '../../utils/helpers.js'
import { useEcoTrace } from '../../useEcoTrace.js'
import { Suspense, useState } from 'react'
import { ChevronLeft, ChevronRight, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
const EnvironmentalMap = lazy(() => import('../../components/EnvironmentalMap.jsx'))

export function MapPage() {
  const { data } = useEcoTrace()
  const [category, setCategory] = useState('All categories')
  const [status, setStatus] = useState('All statuses')
  const [region, setRegion] = useState('All regions')
  const [dateRange, setDateRange] = useState('Any date')
  const [query, setQuery] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [now] = useState(() => Date.now())
  const reports = data.reports.filter((r) =>
    (category === 'All categories' || r.category === category) &&
    (status === 'All statuses' || r.status === status) &&
    (region === 'All regions' || r.region === region) &&
    (dateRange === 'Any date' || now - new Date(r.createdAt).getTime() <= (dateRange === '30 days' ? 30 : 90) * 86400000) &&
    `${r.title} ${r.community} ${r.region}`.toLowerCase().includes(query.toLowerCase()),
  )
  const sites = data.sites.filter((site) => region === 'All regions' || site.region === region)
  const center = [7.95, -1.02]
  return <><div className="map-page">
    <div className="map-page-head wrap"><div><div className="eyebrow">ENVIRONMENTAL MAP</div><h1>Explore the landscape.</h1><p>Community observations and demonstration monitoring sites, shown with their context.</p></div><DemoLabel /></div>
    <div className={`map-explorer ${sidebarOpen ? '' : 'sidebar-collapsed'}`}>
      {sidebarOpen && <aside className="map-sidebar">
        <div className="map-sidebar-title"><div><strong>Map layers</strong><span>Filter what you see</span></div><button className="icon-button" aria-label="Collapse filters" onClick={() => setSidebarOpen(false)}><ChevronLeft size={17} /></button></div>
        <label className="search-field map-search"><Search size={16} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search reports or locations" /></label>
        <label className="field-label">Region<select value={region} onChange={(e) => setRegion(e.target.value)}><option>All regions</option>{regionList.map((x) => <option key={x}>{x}</option>)}</select></label>
        <label className="field-label">Report category<select value={category} onChange={(e) => setCategory(e.target.value)}><option>All categories</option>{categories.map((x) => <option key={x}>{x}</option>)}</select></label>
        <label className="field-label">Report status<select value={status} onChange={(e) => setStatus(e.target.value)}><option>All statuses</option>{statuses.map((x) => <option key={x}>{x}</option>)}</select></label>
        <label className="field-label">Date range<select value={dateRange} onChange={(e) => setDateRange(e.target.value)}><option>Any date</option><option>30 days</option><option>90 days</option></select></label>
        <div className="map-counts"><div><strong>{reports.length}</strong><span>Mapped reports</span></div><div><strong>{sites.length}</strong><span>Demo sites</span></div></div>
        <div className="map-list-heading"><strong>Latest reports</strong><span>{reports.length} results</span></div>
        <div className="map-report-list">{reports.slice(0, 6).map((report) => <Link className="map-report-item" to={`/reports/${report.id}`} key={report.id}><span className="map-item-pin" /><span><strong>{report.title}</strong><small>{report.community}, {report.region} · {relativeDate(report.createdAt)}</small></span><ChevronRight size={15} /></Link>)}</div>
        <div className="map-legend"><strong>Map legend</strong><span><i className="legend-dot green" /> Public report</span><span><i className="legend-dot amber" /> Demonstration monitoring site</span></div>
      </aside>}
      <Suspense fallback={<div className="map-loading">Loading interactive map…</div>}><EnvironmentalMap center={center} reports={reports} sites={sites} MapGraphic={MapGraphic} showFilters={!sidebarOpen} onShowFilters={() => setSidebarOpen(true)} /></Suspense>
    </div>
  </div></>
}
