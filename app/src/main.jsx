import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Icon } from './Icons.jsx'
import { compareGap, compareRank, directionLabel, gapScale, loadRankings, season, sources, updated } from './data/rankings.js'
import { useAniList } from './data/use-anilist.js'
import { readStored, writeStored } from './storage.js'
import './styles.css'

const titles = loadRankings()
const watchKey = 'anigap:watchlist:v1'
const number = new Intl.NumberFormat('en')
const dateShort = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', timeZone: 'UTC' })
const dateFull = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
const charts = Object.entries(sources)

function windowDates(source) {
  return `${dateShort.format(new Date(source.from))}–${dateFull.format(new Date(source.to))}`
}

function rankText(title, key) {
  return title[key] == null ? `Outside top ${sources[key].window}` : `#${title[key]}`
}

function Cover({ title, image }) {
  const [failed, setFailed] = useState(false)
  const initials = title.split(/[\s-]+/).slice(0, 2).map(word => word[0]).join('').toUpperCase()
  return image && !failed
    ? <img className="cover" src={image} alt={`${title} cover`} loading="lazy" onError={() => setFailed(true)} />
    : <div className="cover fallback" role="img" aria-label={`${title} cover placeholder`}>{initials}</div>
}

function Movement({ title, source }) {
  const entry = title[`${source}Entry`]
  const previous = title[`${source}Previous`]
  const current = title[source]
  if (entry) return <span className="movement positive">{entry}</span>
  if (current == null || previous == null) return <span className="movement">—</span>
  const difference = previous - current
  const label = difference > 0 ? 'Up' : difference < 0 ? 'Down' : 'No change'
  return (
    <span className={`movement ${difference > 0 ? 'positive' : difference < 0 ? 'negative' : ''}`}
      aria-label={`${label}${difference ? ` ${Math.abs(difference)} places` : ''}`}>
      <Icon name={difference > 0 ? 'up' : difference < 0 ? 'down' : 'flat'} />
      {difference !== 0 && Math.abs(difference)}
    </span>
  )
}

function Gap({ title }) {
  return (
    <div className={`gap ${title.direction}`}>
      <div className="gap-value"><strong>{title.gapScore}</strong><span>/ 100</span></div>
      <div className="track" aria-hidden="true"><div style={{ width: `${title.gapScore}%` }} /></div>
      <span className="gap-caption">{directionLabel[title.direction]}</span>
    </div>
  )
}

function Save({ title, saved, toggle }) {
  return (
    <button className="save" type="button" onClick={() => toggle(title.id)} aria-pressed={saved}
      aria-label={`Watchlist for ${title.title}`} title={saved ? 'Remove from watchlist' : 'Add to watchlist'}>
      <Icon name="bookmark" filled={saved} />
    </button>
  )
}

function Rank({ title, source }) {
  return (
    <div className={`rank ${source}`}>
      <span className="mobile-label">{sources[source].name}</span>
      <span className={title[source] == null ? 'outside' : 'rank-number'}>{rankText(title, source)}</span>
      {title[source] != null && <Movement title={title} source={source} />}
      {source === 'ac' && title.votes != null && <span className="vote">{title.votes.toFixed(2)}% votes</span>}
    </div>
  )
}

function Metadata({ media, detail = false }) {
  return (
    <div className="metadata">
      <span>AniList <strong>{media?.averageScore == null ? '—' : `${media.averageScore}%`}</strong></span>
      <span>Popularity <strong>{media?.popularity == null ? '—' : number.format(media.popularity)}</strong></span>
      {detail && <span>Episodes <strong>{media?.episodes ?? '—'}</strong></span>}
      {detail && <span>Season year <strong>{media?.seasonYear ?? '—'}</strong></span>}
      <span className="genres">{media?.genres?.length ? media.genres.join(' · ') : 'Genres —'}</span>
    </div>
  )
}

function Ranking({ filters, setFilters, saved, toggle, metadata }) {
  const { search, sort, direction, watchOnly } = filters
  const change = (field, value) => setFilters(previous => ({ ...previous, [field]: value }))
  const visible = titles.filter(title =>
    [title.title, title.alias].some(name => name?.toLowerCase().includes(search.trim().toLowerCase())) &&
    (!direction || title.direction === direction) &&
    (!watchOnly || saved.includes(title.id))
  ).sort(sort === 'gap' ? compareGap : compareRank(sort))

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <div className="season"><span className="status-dot" /> {season} · Week {sources.ac.week} / Week {sources.at.week}</div>
          <h1>Anime Gap Radar</h1>
          <p>See where two overseas fan charts agree and where they split. A higher gap score means the charts are further apart.</p>
        </div>
        <div className="chart-summary">
          {charts.map(([key, source]) => (
            <a className={`source-summary ${key}`} href={source.url} key={key}>
              <span className="source-marker" />
              <span><strong>{source.name} · Week {source.week}</strong><small>{windowDates(source)}</small></span>
              <Icon name="external" />
            </a>
          ))}
        </div>
      </section>
      <aside className="offset">
        <Icon name="info" />
        <span><strong>One-week offset.</strong> Anime Trending is the older snapshot. The voting windows overlap but cover different chart weeks.</span>
      </aside>
      <section aria-labelledby="rankings">
        <div className="section-heading">
          <h2 id="rankings">Gap rankings</h2>
          <span className="result-count" role="status">{visible.length} of {titles.length} titles</span>
        </div>
        <div className="filters">
          <label className="search">
            <Icon name="search" />
            <span className="sr-only">Search titles</span>
            <input type="search" placeholder="Search titles" value={search} onChange={event => change('search', event.target.value)} />
          </label>
          <label className="select"><span>Sort</span>
            <select value={sort} onChange={event => change('sort', event.target.value)}>
              <option value="gap">Gap score</option><option value="ac">Anime Corner rank</option><option value="at">Anime Trending rank</option>
            </select>
          </label>
          <label className="select"><span>Direction</span>
            <select value={direction} onChange={event => change('direction', event.target.value)}>
              <option value="">All directions</option>
              {Object.entries(directionLabel).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
            </select>
          </label>
          <button className="filter-watch" type="button" aria-pressed={watchOnly} onClick={() => change('watchOnly', !watchOnly)}>
            <Icon name="bookmark" filled={watchOnly} /> Saved
          </button>
        </div>
        {visible.length > 0 ? <div className="ranking-panel">
          <div className="ranking-header ranking-grid" aria-hidden="true">
            <span>Title</span><span>Anime Corner</span><span>Anime Trending</span><span>Gap score</span>
          </div>
          <ul className="ranking-list" aria-label="Anime rankings">
            {visible.map(title => {
              const media = metadata[title.id]
              return (
                <li className="ranking-grid ranking-row" key={title.id}>
                  <div className="title-cell">
                    <Cover key={media?.coverImage?.large} title={title.title} image={media?.coverImage?.large} />
                    <div className="title-copy">
                      <h3><a href={`#title/${title.id}`}>{title.title}</a></h3>
                      <Metadata media={media} />
                    </div>
                  </div>
                  <Rank title={title} source="ac" />
                  <Rank title={title} source="at" />
                  <Gap title={title} />
                  <Save title={title} saved={saved.includes(title.id)} toggle={toggle} />
                </li>
              )
            })}
          </ul>
        </div> : <p className="empty">{watchOnly && !saved.length ? 'Your watchlist is empty. Use the bookmark beside any title to save it.' : 'No titles match these filters.'}</p>}
      </section>
    </>
  )
}

function Detail({ title, media, saved, toggle }) {
  const missingSource = charts.find(([key]) => title[key] == null)?.[1]
  return (
    <>
      <a href="#" className="back"><Icon name="left" /> Back to rankings</a>
      <section className="detail-hero">
        <Cover key={media?.coverImage?.large} title={title.title} image={media?.coverImage?.large} />
        <div>
          <p className="season">{season}</p>
          <h1>{title.title}</h1>
          <Metadata media={media} detail />
        </div>
        <Save title={title} saved={saved} toggle={toggle} />
      </section>
      <div className="detail-grid">
        <section className="panel">
          <h2>Why the gap?</h2>
          <p>{title.note ?? `${title.title} placed ${rankText(title, 'ac')} on Anime Corner and was outside Anime Trending’s Top 10.`}</p>
          <Gap title={title} />
          {missingSource && <p className="muted">This score uses a proxy of {missingSource.window + 1} for {missingSource.name} because its exact rank is unavailable.</p>}
        </section>
        <section className="panel">
          <h2>Source breakdown</h2>
          {charts.map(([key, source]) => (
            <div className="detail-source" key={key}>
              <div><a href={source.url}>{source.name} · Week {source.week}</a><p className="muted">{windowDates(source)}</p></div>
              <Rank title={title} source={key} />
              <span className="muted">Previous rank {title[`${key}Previous`] ? `#${title[`${key}Previous`]}` : '—'}</span>
            </div>
          ))}
          <p className="muted">Anime Trending’s snapshot is one chart week older.</p>
        </section>
      </div>
    </>
  )
}

function Methodology() {
  return (
    <div className="article">
      <h1>Methodology</h1>
      <p>AniGap compares the weekly ranks of two overseas fan charts. The Fall 2026 snapshot includes Anime Corner’s top 20, Anime Trending’s top 10, and additional cross-source ranks verified in the TierLab research notes.</p>
      <section className="panel">
        <h2>How the gap score works</h2>
        <p>Take the absolute difference between the two ranks. Divide by {gapScale}, the largest observed split in this snapshot, multiply by 100, round to the nearest integer, and cap at 100.</p>
        <p className="formula">min(100, round(|AC − AT| / {gapScale} × 100))</p>
        <p>A gap of two places or fewer is aligned. Otherwise the direction favours the lower numerical rank used in the calculation.</p>
        <p>When an exact rank is missing, the formula uses 21 for Anime Corner or 11 for Anime Trending. The title still displays “Outside top 20” or “Outside top 10”. A direction based on a proxy can differ from the true chart order. Where an exact rank is known, such as Rayearth’s Anime Corner #24, the score uses it.</p>
      </section>
      <section className="panel">
        <h2>Sources</h2>
        <p>Anime Trending’s Week 8 snapshot is one chart week older than Anime Corner’s Week 9. Timing may contribute to a split.</p>
        <ul>
          {charts.map(([key, source]) => (
            <li key={key}><a href={source.url}>{source.name} · Week {source.week}</a> ({windowDates(source)})</li>
          ))}
          <li><a href={sources.ac.historyUrl}>Anime Corner poll history</a> and <a href={sources.ac.previousUrl}>Week 8 results</a> for prior-week movement</li>
          <li><a href="https://anilist.co">AniList</a> for optional cover art, scores, popularity, genres and episode counts</li>
        </ul>
      </section>
    </div>
  )
}

function App() {
  const [route, setRoute] = useState(() => window.location.hash.slice(1))
  const [filters, setFilters] = useState({ search: '', sort: 'gap', direction: '', watchOnly: false })
  const [saved, setSaved] = useState(() => {
    const stored = readStored(watchKey, [])
    return Array.isArray(stored) ? stored : []
  })
  const metadata = useAniList(titles)
  const main = useRef(null)

  useEffect(() => {
    function navigate() {
      const next = window.location.hash.slice(1)
      if (next === 'main') return
      setRoute(next)
      window.scrollTo(0, 0)
      main.current.focus({ preventScroll: true })
    }
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])

  useEffect(() => writeStored(watchKey, saved), [saved])

  function toggle(id) {
    setSaved(previous => previous.includes(id) ? previous.filter(item => item !== id) : [...previous, id])
  }

  const title = titles.find(title => route === `title/${title.id}`)
  const methodology = route === 'methodology'

  return (
    <>
      <a className="skip" href="#main" onClick={event => {
        event.preventDefault()
        main.current.focus()
      }}>Skip to content</a>
      <header className="site-header">
        <div className="shell header-inner">
          <a href="#" className="brand"><span className="brand-mark"><Icon name="radar" /></span>Ani<span>Gap</span></a>
          <nav aria-label="Main">
            <a href="#" aria-current={!methodology && !title ? 'page' : undefined}>Rankings</a>
            <a href="#methodology" aria-current={methodology ? 'page' : undefined}>Methodology</a>
          </nav>
          <p className="updated">{season} · Week {sources.ac.week} / Week {sources.at.week}{' '}<br />
            Last updated <time dateTime={updated}>{dateFull.format(new Date(updated))}</time>
          </p>
        </div>
      </header>
      <main className="shell" id="main" ref={main} tabIndex="-1">
        {methodology ? <Methodology /> : title
          ? <Detail title={title} media={metadata[title.id]} saved={saved.includes(title.id)} toggle={toggle} />
          : <Ranking filters={filters} setFilters={setFilters} saved={saved} toggle={toggle} metadata={metadata} />}
      </main>
      <footer className="shell footer"><span>AniGap · {season}</span><a href="#methodology">Methodology &amp; sources <Icon name="right" /></a></footer>
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
