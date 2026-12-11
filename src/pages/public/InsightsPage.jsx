import { categories, regionList, shortCategory } from '../../utils/constants.js'
import { DemoLabel, PageIntro } from '../../components/common.jsx'
import { formatDate } from '../../utils/helpers.js'
import { BarChart, ChartCard, LineChart } from '../../components/ChartCard.jsx'
import { useEcoTrace } from '../../useEcoTrace.js'
import { useState } from 'react'
import { Activity, ArrowRight, Clock3, Droplets, MapPin, Waves } from 'lucide-react'
import { Link } from 'react-router-dom'

export function InsightsPage() {
  const { data } = useEcoTrace()
  const [siteId, setSiteId] = useState(data.sites[0]?.id || '')
  const site = data.sites.find((item) => item.id === siteId) || data.sites[0]
  const readings = data.readings.filter((r) => r.siteId === site?.id).sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp))
  const categoryCounts = categories.map((category) => ({ label: shortCategory(category), value: data.reports.filter((r) => r.category === category).length }))
  return <><div className="wrap page-wrap">
    <PageIntro eyebrow="ENVIRONMENTAL INFORMATION" title="Environmental insights." description="Explore sample monitoring measurements and community observations. All readings shown here are simulated demonstration data." ><DemoLabel>Simulated measurements</DemoLabel></PageIntro>
    <div className="insight-callout"><Activity size={18} /><span><strong>Demonstration only.</strong> EcoTrace Ghana does not provide guaranteed real-time monitoring. Readings are simulated and are not measurements of actual water conditions.</span></div>
    <div className="insights-toolbar"><div><span className="eyebrow">DEMONSTRATION STATION</span><h2>{site?.name || 'Monitoring station'}</h2><p><MapPin size={14} /> {site?.community}, {site?.region} · Sensor {site?.sensor}</p></div><label className="field-label">Choose a station<select value={siteId} onChange={(e) => setSiteId(e.target.value)}>{data.sites.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></label></div>
    <div className="measurement-cards">{[
      ['Water turbidity', `${readings.at(-1)?.turbidity ?? '—'} NTU`, 'Latest simulated reading', <Waves />],
      ['Water temperature', `${readings.at(-1)?.temperature ?? '—'} °C`, 'Latest simulated reading', <Activity />],
      ['pH estimate', readings.at(-1)?.ph ?? '—', 'Latest simulated reading', <Droplets />],
      ['Data freshness', readings.at(-1) ? formatDate(readings.at(-1).timestamp) : 'No data', 'Most recent sample date', <Clock3 />],
    ].map(([title, value, note, icon]) => <div className="measurement-card" key={title}><span className="measurement-icon">{icon}</span><span>{title}</span><strong>{value}</strong><small>{note}</small></div>)}</div>
    <div className="chart-grid"><ChartCard title="Turbidity trend" subtitle="Simulated NTU · weekly samples">{readings.length ? <LineChart data={readings.map((r) => ({ label: new Date(r.timestamp).toLocaleDateString('en', { day: 'numeric', month: 'short' }), value: r.turbidity }))} color="#36866a" /> : <div className="soft-empty">No readings to display.</div>}</ChartCard>
      <ChartCard title="Temperature trend" subtitle="Simulated °C · weekly samples"><LineChart data={readings.map((r) => ({ label: new Date(r.timestamp).toLocaleDateString('en', { day: 'numeric', month: 'short' }), value: r.temperature }))} color="#d6a64f" /></ChartCard>
      <ChartCard title="Reports by category" subtitle="Current demonstration report dataset"><BarChart data={categoryCounts} /></ChartCard>
      <ChartCard title="Reports by region" subtitle="Community reports in the current dataset"><BarChart data={regionList.map((region) => ({ label: region, value: data.reports.filter((r) => r.region === region).length }))} /></ChartCard></div>
    <div className="section-heading insights-subhead"><div><div className="eyebrow">ENVIRONMENTAL OBSERVATIONS</div><h2>Community reports over time.</h2></div><Link className="text-link" to="/reports">Explore all reports <ArrowRight size={14} /></Link></div>
    <div className="content-card data-table-wrap"><table className="data-table"><thead><tr><th>Station</th><th>Sensor</th><th>Latest reading</th><th>Turbidity</th><th>Temperature</th><th>Status</th></tr></thead><tbody>{data.sites.map((s) => { const latest = data.readings.filter((r) => r.siteId === s.id).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))[0]; return <tr key={s.id}><td><strong>{s.name}</strong><small>{s.community}, {s.region}</small></td><td>{s.sensor}</td><td>{formatDate(latest?.timestamp)}</td><td>{latest?.turbidity} NTU</td><td>{latest?.temperature} °C</td><td><span className={`site-status ${s.status === 'Active' ? 'site-active' : ''}`}>{s.status}</span></td></tr> })}</tbody></table></div>
  </div></>
}
