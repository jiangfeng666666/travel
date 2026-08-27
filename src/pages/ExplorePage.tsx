import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { DestinationCard } from '../components/DestinationCard'
import { destinations, destinationsByTag, searchDestinations, themes } from '../data/destinations'

export function ExplorePage() {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const tag = params.get('tag') ?? ''
  const [draft, setDraft] = useState(query)

  const results = useMemo(() => {
    const searched = searchDestinations(query)
    if (!tag) return searched
    const tagged = new Set(destinationsByTag(tag).map((item) => item.id))
    return searched.filter((item) => tagged.has(item.id))
  }, [query, tag])

  const applyQuery = (next: string) => {
    const copy = new URLSearchParams(params)
    if (next) copy.set('q', next)
    else copy.delete('q')
    setParams(copy)
  }

  const applyTag = (next: string) => {
    const copy = new URLSearchParams(params)
    if (next && next !== tag) copy.set('tag', next)
    else copy.delete('tag')
    setParams(copy)
  }

  return (
    <main className="page">
      <div className="section-head">
        <div>
          <h1 className="section-title">发现目的地</h1>
          <p className="muted">
            共 {destinations.length} 个可规划目的地。点进详情即可生成行程。
          </p>
        </div>
      </div>
      <form
        className="search-row"
        onSubmit={(event) => {
          event.preventDefault()
          applyQuery(draft.trim())
        }}
      >
        <input
          aria-label="筛选目的地"
          placeholder="城市、景点、菜…"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
        <button className="btn" type="submit">
          筛选
        </button>
      </form>
      <div className="row" style={{ marginTop: 16 }}>
        {themes.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`chip ${tag === item.id ? 'active' : ''}`}
            onClick={() => applyTag(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <section className="section">
        {results.length === 0 ? (
          <div className="empty panel">
            <h3>没有匹配的目的地</h3>
            <p className="muted">试试「京都」「熊猫」或清掉筛选。</p>
          </div>
        ) : (
          <div className="grid cards">
            {results.map((destination) => (
              <DestinationCard key={destination.id} destination={destination} />
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
