import { lazy, Suspense } from 'react'
import { TrendingUp } from 'lucide-react'
export const LineChart = lazy(() => import('./charts.jsx').then((module) => ({ default: module.LineChart })))
export const BarChart = lazy(() => import('./charts.jsx').then((module) => ({ default: module.BarChart })))

export function ChartCard({ title, subtitle, children }) {
  return <section className="chart-card"><div className="chart-card-head"><div><h3>{title}</h3><p>{subtitle}</p></div><span className="chart-menu"><TrendingUp size={17} /></span></div><Suspense fallback={<div className="chart-loading" role="status">Loading visualization…</div>}>{children}</Suspense></section>
}
