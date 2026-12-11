import {
  Bar, BarChart as RechartsBarChart, CartesianGrid, Cell, Line, LineChart as RechartsLineChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts'

export function LineChart({ data, color = '#36866a' }) {
  if (!data.length) return <div className="soft-empty">No readings to display.</div>
  return <div className="svg-chart" role="img" aria-label="Line chart of demonstration environmental readings"><ResponsiveContainer width="100%" height={220}>
    <RechartsLineChart data={data} margin={{ top: 10, right: 12, left: -15, bottom: 4 }}>
      <CartesianGrid stroke="#edf0ec" strokeDasharray="3 4" vertical={false} />
      <XAxis dataKey="label" tick={{ fill: '#909a93', fontSize: 9 }} axisLine={{ stroke: '#dce4dd' }} tickLine={false} />
      <YAxis tick={{ fill: '#909a93', fontSize: 9 }} axisLine={false} tickLine={false} width={34} />
      <Tooltip contentStyle={{ border: '1px solid #e4e9e3', borderRadius: 5, fontSize: 10 }} />
      <Line type="monotone" dataKey="value" stroke={color} strokeWidth={2.5} dot={{ r: 3, fill: '#fff', strokeWidth: 2 }} activeDot={{ r: 5 }} />
    </RechartsLineChart>
  </ResponsiveContainer></div>
}

export function BarChart({ data }) {
  const height = Math.max(150, data.length * 31 + 16)
  return <div className="bar-chart" role="img" aria-label="Bar chart"><ResponsiveContainer width="100%" height={height}>
    <RechartsBarChart data={data} layout="vertical" margin={{ top: 3, right: 15, bottom: 3, left: 4 }}>
      <CartesianGrid stroke="#edf0ec" strokeDasharray="3 4" horizontal={false} />
      <XAxis type="number" allowDecimals={false} tick={{ fill: '#909a93', fontSize: 9 }} axisLine={{ stroke: '#dce4dd' }} tickLine={false} />
      <YAxis type="category" dataKey="label" width={132} tick={{ fill: '#78857d', fontSize: 9 }} axisLine={false} tickLine={false} interval={0} />
      <Tooltip contentStyle={{ border: '1px solid #e4e9e3', borderRadius: 5, fontSize: 10 }} />
      <Bar dataKey="value" radius={[0, 4, 4, 0]} maxBarSize={12}>{data.map((item, index) => <Cell key={item.label} fill={index === 0 ? '#36866a' : '#83aa8e'} />)}</Bar>
    </RechartsBarChart>
  </ResponsiveContainer></div>
}
