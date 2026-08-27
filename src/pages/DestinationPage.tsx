import { useMemo, useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { categoryLabel, getDestination } from '../data/destinations'
import { createTrip, todayIso } from '../lib/trips'
import { useFavorites, useTrips } from '../store'

export function DestinationPage() {
  const { id = '' } = useParams()
  const destination = getDestination(id)
  const navigate = useNavigate()
  const { save } = useTrips()
  const { has, toggle } = useFavorites()
  const [days, setDays] = useState(4)
  const [startDate, setStartDate] = useState(todayIso())
  const [name, setName] = useState('')

  const grouped = useMemo(() => {
    if (!destination) return []
    return (['attraction', 'food', 'stay'] as const).map((category) => ({
      category,
      items: destination.places.filter((place) => place.category === category),
    }))
  }, [destination])

  if (!destination) {
    return (
      <main className="page">
        <div className="empty panel">
          <h3>没有这个目的地</h3>
          <Link to="/explore">回到发现</Link>
        </div>
      </main>
    )
  }

  const onCreate = (event: FormEvent) => {
    event.preventDefault()
    const trip = createTrip({
      destinationId: destination.id,
      name,
      startDate,
      days,
    })
    save(trip)
    navigate(`/trips/${trip.id}`)
  }

  return (
    <main className="page">
      <section className="dest-hero">
        <img src={destination.hero} alt={destination.name} />
        <div className="hero-mask" />
        <div className="dest-hero-copy">
          <div className="kicker">
            {destination.country} · {destination.region}
          </div>
          <h1>{destination.name}</h1>
          <p className="lede">{destination.tagline}</p>
        </div>
      </section>

      <div className="split">
        <article className="panel">
          <p className="muted">{destination.summary}</p>
          <div className="meta">
            <span>建议 {destination.daysSuggested}</span>
            <span>{destination.bestSeason}</span>
            <span>预算 {destination.budget}</span>
          </div>
          <div className="gallery">
            {destination.gallery.map((src) => (
              <img key={src} src={src} alt={`${destination.name} 风景`} />
            ))}
          </div>
          {grouped.map((group) => (
            <section key={group.category} className="section" style={{ marginTop: 28 }}>
              <h2 className="section-title" style={{ fontSize: 24 }}>
                {categoryLabel[group.category]}
              </h2>
              {group.items.map((place) => (
                <article className="place catalog panel" key={place.id} style={{ padding: 0, overflow: 'hidden' }}>
                  <div className="place-media">
                    <img src={place.image} alt={place.name} />
                  </div>
                  <div>
                    <h3>{place.name}</h3>
                    <p className="tiny" style={{ margin: 0 }}>
                      {place.note}
                    </p>
                    <div className="meta">
                      <span>{place.durationHours} 小时</span>
                      <span>{place.cost}</span>
                    </div>
                  </div>
                </article>
              ))}
            </section>
          ))}
        </article>

        <aside className="panel">
          <h2 className="section-title" style={{ fontSize: 26 }}>
            写成行程
          </h2>
          <p className="muted">选出发日期和天数，进去后再把景点拖进每一天。</p>
          <form className="form-grid" onSubmit={onCreate} style={{ marginTop: 16 }}>
            <label className="field" style={{ gridColumn: '1 / -1' }}>
              <span>行程名</span>
              <input
                value={name}
                placeholder={`${destination.name}小住`}
                onChange={(event) => setName(event.target.value)}
              />
            </label>
            <label className="field">
              <span>出发</span>
              <input type="date" value={startDate} onChange={(event) => setStartDate(event.target.value)} />
            </label>
            <label className="field">
              <span>天数</span>
              <input
                type="number"
                min={1}
                max={14}
                value={days}
                onChange={(event) => setDays(Number(event.target.value))}
              />
            </label>
            <div className="actions" style={{ gridColumn: '1 / -1' }}>
              <button className="btn" type="submit">
                开始规划
              </button>
              <button className="btn ghost" type="button" onClick={() => toggle(destination.id)}>
                {has(destination.id) ? '已收藏' : '收藏'}
              </button>
            </div>
          </form>
        </aside>
      </div>
    </main>
  )
}
