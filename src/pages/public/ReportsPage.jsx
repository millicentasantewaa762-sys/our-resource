import { PageIntro, ReportCard } from '../../components/common.jsx'
import { categories, regionList, statuses } from '../../utils/constants.js'
import { useEcoTrace } from '../../useEcoTrace.js'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, Filter, MapPin, Plus, Search, ShieldCheck, SlidersHorizontal } from 'lucide-react'

export function ReportsPage() {
  const { data } = useEcoTrace()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All categories')
  const [region, setRegion] = useState('All regions')
  const [status, setStatus] = useState('All statuses')
  const [sort, setSort] = useState('Newest first')
  const reports = useMemo(() => data.reports.filter((r) =>
    (category === 'All categories' || r.category === category) &&
    (region === 'All regions' || r.region === region) &&
    (status === 'All statuses' || r.status === status) &&
    `${r.title} ${r.description} ${r.community} ${r.region} ${r.id}`.toLowerCase().includes(query.toLowerCase()),
  ).sort((a, b) => sort === 'Oldest first' ? new Date(a.createdAt) - new Date(b.createdAt) : new Date(b.createdAt) - new Date(a.createdAt)), [data.reports, category, region, status, query, sort])
  const clearFilters = () => { setQuery(''); setCategory('All categories'); setRegion('All regions'); setStatus('All statuses') }
  return <><div className="wrap page-wrap">
    <PageIntro eyebrow="COMMUNITY REPORTS" title="Reports from the community." description="Browse environmental observations shared by community members. A submitted report is not automatically verified.">
      <Link to="/report" className="button button-primary"><Plus size={16} /> Submit a report</Link>
    </PageIntro>
    <div className="reports-toolbar"><label className="search-field"><Search size={17} /><input placeholder="Search reports, places or reference" value={query} onChange={(e) => setQuery(e.target.value)} /></label>
      <label className="field-label compact-select"><Filter size={15} /><select value={category} onChange={(e) => setCategory(e.target.value)}><option>All categories</option>{categories.map((x) => <option key={x}>{x}</option>)}</select></label>
      <label className="field-label compact-select"><MapPin size={15} /><select value={region} onChange={(e) => setRegion(e.target.value)}><option>All regions</option>{regionList.map((x) => <option key={x}>{x}</option>)}</select></label>
      <label className="field-label compact-select"><SlidersHorizontal size={15} /><select value={status} onChange={(e) => setStatus(e.target.value)}><option>All statuses</option>{statuses.map((x) => <option key={x}>{x}</option>)}</select></label>
      <label className="field-label compact-select sort-select"><ArrowDown size={15} /><select value={sort} onChange={(e) => setSort(e.target.value)}><option>Newest first</option><option>Oldest first</option></select></label>
    </div>
    <div className="results-row"><span><strong>{reports.length}</strong> reports found</span><span className="report-ethics"><ShieldCheck size={14} /> Public reports are community observations</span></div>
    {reports.length ? <div className="reports-grid">{reports.map((report) => <ReportCard key={report.id} report={report} />)}</div> : <div className="empty-state"><Search size={25} /><h3>No matching reports</h3><p>Try changing your search or filters.</p><button className="button button-secondary" onClick={clearFilters}>Clear filters</button></div>}
  </div></>
}
