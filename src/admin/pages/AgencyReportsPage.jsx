import { AgencyPageHeader, RiskChip } from '../components/AgencyPageHeader.jsx'
import { formatDate, notify } from '../../utils/helpers.js'
import { categories, regionList, statuses } from '../../utils/constants.js'
import { StatusBadge } from '../../components/common.jsx'
import { useEcoTrace } from '../../useEcoTrace.js'
import { useState } from 'react'
import { ChevronLeft, ChevronRight, Filter, Plus, Search } from 'lucide-react'
import { Link } from 'react-router-dom'

export function AgencyReportsPage() {
  const { data } = useEcoTrace()
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('All statuses')
  const [category, setCategory] = useState('All categories')
  const [region, setRegion] = useState('All regions')
  const [dateRange, setDateRange] = useState('Any date')
  const [sort, setSort] = useState('Newest first')
  const [page, setPage] = useState(1)
  const perPage = 8
  const [now] = useState(() => Date.now())
  const reports = data.reports.filter((r) =>
    (status === 'All statuses' || r.status === status) && (category === 'All categories' || r.category === category) &&
    (region === 'All regions' || r.region === region) &&
    (dateRange === 'Any date' || now - new Date(r.createdAt).getTime() <= (dateRange === '30 days' ? 30 : 90) * 86400000) &&
    `${r.id} ${r.title} ${r.community} ${r.district}`.toLowerCase().includes(query.toLowerCase()),
  ).sort((a, b) => sort === 'Oldest first' ? new Date(a.createdAt) - new Date(b.createdAt) : sort === 'Highest risk' ? (b.riskScore ?? -1) - (a.riskScore ?? -1) : sort === 'Lowest risk' ? (a.riskScore ?? 101) - (b.riskScore ?? 101) : new Date(b.createdAt) - new Date(a.createdAt))
  const pageCount = Math.max(1, Math.ceil(reports.length / perPage))
  const currentPage = Math.min(page, pageCount)
  return <><AgencyPageHeader eyebrow="CASE MANAGEMENT" title="Incident reports" description="Review public submissions and maintain accurate, transparent case records."><button className="button button-primary" onClick={() => notify('New reports are submitted through the public report form.')}><Plus size={15} /> Public intake</button></AgencyPageHeader>
    <div className="agency-table-tools"><label className="search-field"><Search size={16} /><input placeholder="Search reference, title or location" value={query} onChange={(e) => { setQuery(e.target.value); setPage(1) }} /></label><label className="field-label compact-select"><Filter size={14} /><select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1) }}><option>All statuses</option>{statuses.map((x) => <option key={x}>{x}</option>)}</select></label><label className="field-label compact-select"><select value={category} onChange={(e) => { setCategory(e.target.value); setPage(1) }}><option>All categories</option>{categories.map((x) => <option key={x}>{x}</option>)}</select></label><label className="field-label compact-select"><select value={region} onChange={(e) => { setRegion(e.target.value); setPage(1) }}><option>All regions</option>{regionList.map((x) => <option key={x}>{x}</option>)}</select></label><label className="field-label compact-select"><select value={dateRange} onChange={(e) => { setDateRange(e.target.value); setPage(1) }}><option>Any date</option><option>30 days</option><option>90 days</option></select></label><label className="field-label compact-select"><select value={sort} onChange={(e) => { setSort(e.target.value); setPage(1) }}><option>Newest first</option><option>Oldest first</option><option>Highest risk</option><option>Lowest risk</option></select></label></div>
    <div className="agency-panel table-panel"><div className="panel-heading"><div><h2>Report register</h2><p>{reports.length} report{reports.length === 1 ? '' : 's'} match your filters</p></div><span className="ref-number">DEMO DATASET</span></div>{reports.length ? <><div className="data-table-wrap"><table className="data-table agency-data-table"><thead><tr><th>Reference / title</th><th>Category</th><th>Location</th><th>Submitted</th><th>Risk indicator</th><th>Status</th><th /></tr></thead><tbody>{reports.slice((currentPage - 1) * perPage, currentPage * perPage).map((r) => <tr key={r.id}><td><Link to={`/agency/reports/${r.id}`}><strong>{r.title}</strong><small>{r.id}</small></Link></td><td>{r.category}</td><td>{r.community}<small>{r.region}</small></td><td>{formatDate(r.createdAt)}</td><td>{r.riskScore == null ? <span className="risk-na">Not assessed</span> : <RiskChip score={r.riskScore} />}</td><td><StatusBadge status={r.status} /></td><td><Link className="table-action" aria-label={`View ${r.id}`} to={`/agency/reports/${r.id}`}><ChevronRight size={17} /></Link></td></tr>)}</tbody></table></div><div className="pagination"><span>Showing {(currentPage - 1) * perPage + 1}–{Math.min(currentPage * perPage, reports.length)} of {reports.length}</span><div><button disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)} aria-label="Previous page"><ChevronLeft size={16} /></button><span>Page {currentPage} of {pageCount}</span><button disabled={currentPage === pageCount} onClick={() => setPage(currentPage + 1)} aria-label="Next page"><ChevronRight size={16} /></button></div></div></> : <div className="empty-state"><Search size={24} /><h3>No reports match your filters</h3><p>Try adjusting your search or selected filters.</p><button className="button button-secondary" onClick={() => { setQuery(''); setStatus('All statuses'); setCategory('All categories'); setRegion('All regions'); setDateRange('Any date'); setSort('Newest first') }}>Clear filters</button></div>}</div>
  </>
}
