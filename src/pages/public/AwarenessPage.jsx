import { NotFound, PageIntro } from '../../components/common.jsx'
import { formatDate, useHeroFallback } from '../../utils/helpers.js'
import { useEcoTrace } from '../../useEcoTrace.js'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Search, ShieldCheck } from 'lucide-react'

export function AwarenessPage() {
  const { data } = useEcoTrace()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All topics')
  const topics = ['All topics', ...new Set(data.articles.map((a) => a.category))]
  const articles = data.articles.filter((a) => (category === 'All topics' || a.category === category) && `${a.title} ${a.excerpt}`.toLowerCase().includes(query.toLowerCase()))
  const featured = data.articles[0]
  return <><div className="wrap page-wrap">
    <PageIntro eyebrow="LEARN & TAKE PART" title="Awareness for a healthier environment." description="Thoughtful, practical resources about environmental change, community reporting and responsible use of information." />
    <Link to={`/awareness/${featured.slug}`} className="featured-article"><img src={featured.image} alt="" /><div className="featured-article-copy"><span className="category-chip">{featured.category} · FEATURED</span><h2>{featured.title}</h2><p>{featured.excerpt}</p><span className="article-meta">{featured.author} · {featured.minutes} min read <ArrowRight size={15} /></span></div></Link>
    <div className="awareness-controls"><label className="search-field"><Search size={16} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search articles" /></label><div className="topic-tabs">{topics.map((topic) => <button className={category === topic ? 'topic-active' : ''} key={topic} onClick={() => setCategory(topic)}>{topic}</button>)}</div></div>
    <div className="article-grid">{articles.map((article) => <ArticleCard key={article.slug} article={article} />)}</div>
    {!articles.length && <div className="empty-state"><Search size={24} /><h3>No articles match that search</h3><p>Try a different search term or topic.</p></div>}
  </div></>
}

export function ArticleCard({ article }) {
  return <article className="article-card"><Link to={`/awareness/${article.slug}`}><img src={article.image} onError={useHeroFallback} alt="" loading="lazy" /><div className="article-card-content"><span className="category-chip">{article.category}</span><h3>{article.title}</h3><p>{article.excerpt}</p><div className="article-meta">{formatDate(article.date)} · {article.minutes} min read <ArrowRight size={14} /></div></div></Link></article>
}

export function ArticlePage() {
  const { slug } = useParams()
  const { data } = useEcoTrace()
  const article = data.articles.find((item) => item.slug === slug)
  if (!article) return <><NotFound /></>
  return <><div className="wrap article-page"><Link to="/awareness" className="back-link"><ArrowLeft size={15} /> Awareness library</Link><div className="article-hero"><img src={article.image} onError={useHeroFallback} alt="" /><span className="category-chip">{article.category}</span></div><article className="article-body"><div className="eyebrow">ECOTRACE GHANA AWARENESS</div><h1>{article.title}</h1><div className="article-byline">{article.author} <span>·</span> {formatDate(article.date)} <span>·</span> {article.minutes} min read</div><p className="article-lead">{article.excerpt}</p>{article.body.map((p, i) => <p key={i}>{p}</p>)}<div className="article-endnote"><ShieldCheck size={17} /> Information should be interpreted with care. Community reports do not establish cause or responsibility.</div></article><div className="related-articles"><div className="section-heading"><div><div className="eyebrow">CONTINUE EXPLORING</div><h2>Related resources.</h2></div><Link to="/awareness" className="text-link">All articles <ArrowRight size={14} /></Link></div><div className="article-grid">{data.articles.filter((item) => item.slug !== slug).slice(0, 3).map((item) => <ArticleCard article={item} key={item.slug} />)}</div></div></div></>
}
