import { useMemo, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { DestinationCard } from '../components/DestinationCard'
import { destinations, themes } from '../data/destinations'

export function HomePage() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const featured = destinations.slice(0, 4)
  const rest = destinations.slice(4)

  const onSearch = (event: FormEvent) => {
    event.preventDefault()
    const next = query.trim()
    navigate(next ? `/explore?q=${encodeURIComponent(next)}` : '/explore')
  }

  const seasonal = useMemo(
    () => destinations.filter((item) => item.tags.includes('山野') || item.tags.includes('古镇')).slice(0, 3),
    [],
  )

  return (
    <main>
      <section className="page" style={{ paddingTop: 20 }}>
        <div className="hero">
          <img src={destinations[0].hero} alt="京都伏见稻荷" />
          <div className="hero-mask" />
          <div className="hero-copy">
            <div className="kicker">Tujian · 途见</div>
            <h1>下一趟旅行，先写在这里。</h1>
            <p className="lede">
              发现目的地，把景点、吃饭和住宿排进日程。数据存在本地，打开就能继续改。
            </p>
            <form className="search-row" onSubmit={onSearch}>
              <input
                aria-label="搜索目的地"
                placeholder="搜京都、熊猫、黑沙滩…"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
              <button className="btn" type="submit">
                开始找路
              </button>
              <Link className="btn secondary" to="/explore">
                全部目的地
              </Link>
            </form>
          </div>
        </div>

        <section className="section">
          <div className="section-head">
            <h2 className="section-title">按心情出发</h2>
            <p className="muted" style={{ margin: 0 }}>
              古镇、海岛、山野，或只为吃一顿。
            </p>
          </div>
          <div className="grid themes">
            {themes.map((theme) => (
              <Link className="theme" key={theme.id} to={`/explore?tag=${encodeURIComponent(theme.id)}`}>
                <div className="tiny">{theme.hint}</div>
                <h3>{theme.label}</h3>
              </Link>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-head">
            <h2 className="section-title">编辑部推荐</h2>
            <Link to="/explore">看全部 →</Link>
          </div>
          <div className="grid cards">
            {featured.map((destination) => (
              <DestinationCard key={destination.id} destination={destination} />
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-head">
            <h2 className="section-title">这个季节也合适</h2>
            <p className="muted" style={{ margin: 0 }}>
              {seasonal.map((item) => item.name).join(' · ')}
            </p>
          </div>
          <div className="grid cards">
            {rest.map((destination) => (
              <DestinationCard key={destination.id} destination={destination} />
            ))}
          </div>
        </section>
      </section>
    </main>
  )
}
