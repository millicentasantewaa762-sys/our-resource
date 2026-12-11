

export function AgencyPageHeader({ eyebrow, title, description, children }) {
  return <div className="agency-page-header"><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div>{children}</div>
}

export function RiskChip({ score }) {
  const level = score >= 80 ? 'Critical' : score >= 60 ? 'High' : score >= 35 ? 'Moderate' : 'Low'
  return <span className={`risk-chip risk-${level.toLowerCase()}`}>{score}<small>{level}</small></span>
}
