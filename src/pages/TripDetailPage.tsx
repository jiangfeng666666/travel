import { useMemo, useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { categoryLabel, getDestination, type PlaceCategory } from '../data/destinations'
import {
  addCustomItem,
  addDays,
  addPlaceToDay,
  dayHours,
  formatDate,
  itemsForDay,
  moveItem,
  removeItem,
} from '../lib/trips'
import { useTrips } from '../store'

export function TripDetailPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const { trips, save, remove } = useTrips()
  const trip = trips.find((item) => item.id === id)
  const destination = trip ? getDestination(trip.destinationId) : undefined
  const [selectedDay, setSelectedDay] = useState(1)
  const [customTitle, setCustomTitle] = useState('')
  const [customCategory, setCustomCategory] = useState<PlaceCategory>('attraction')

  const unusedPlaces = useMemo(() => {
    if (!destination || !trip) return []
    const used = new Set(trip.items.map((item) => item.placeId).filter(Boolean))
    return destination.places.filter((place) => !used.has(place.id))
  }, [destination, trip])

  if (!trip || !destination) {
    return (
      <main className="page">
        <div className="empty panel">
          <h3>找不到这份行程</h3>
          <Link to="/trips">返回行程列表</Link>
        </div>
      </main>
    )
  }

  const addPlace = (placeId: string) => {
    const place = destination.places.find((item) => item.id === placeId)
    if (!place) return
    save(addPlaceToDay(trip, place, selectedDay))
  }

  const onCustom = (event: FormEvent) => {
    event.preventDefault()
    const next = addCustomItem(trip, {
      title: customTitle,
      category: customCategory,
      day: selectedDay,
    })
    save(next)
    setCustomTitle('')
  }

  const days = Array.from({ length: trip.days }, (_, index) => index + 1)

  return (
    <main className="page">
      <div className="trip-head section-head">
        <div>
          <div className="kicker" style={{ color: 'var(--ink-soft)', borderColor: 'var(--line)' }}>
            {destination.name} · {formatDate(trip.startDate)} 出发
          </div>
          <h1 className="section-title">{trip.name}</h1>
          <p className="muted">
            先点某一天，再从右侧加入景点。一天建议控制在 8 小时以内。
          </p>
        </div>
        <div className="actions">
          <Link className="btn secondary" to={`/destination/${destination.id}`}>
            目的地详情
          </Link>
          <button
            className="btn danger"
            type="button"
            onClick={() => {
              remove(trip.id)
              navigate('/trips')
            }}
          >
            删除行程
          </button>
        </div>
      </div>

      <div className="split">
        <section>
          <div className="days-board">
            {days.map((day) => (
              <button
                key={day}
                type="button"
                className="day-col"
                onClick={() => setSelectedDay(day)}
                style={{
                  outline: selectedDay === day ? '2px solid var(--terracotta)' : undefined,
                  textAlign: 'left',
                  cursor: 'pointer',
                }}
              >
                <h3>
                  第 {day} 天
                  <span className="tiny"> · {addDays(trip.startDate, day - 1)}</span>
                </h3>
                <div className="tiny">{dayHours(trip, day)} 小时</div>
                {itemsForDay(trip, day).length === 0 ? (
                  <p className="tiny">还是空的，点这里再加项目。</p>
                ) : (
                  itemsForDay(trip, day).map((item) => (
                    <article className="item" key={item.id} onClick={(event) => event.stopPropagation()}>
                      <div className="item-top">
                        <strong>{item.title}</strong>
                        <button
                          className="icon-btn"
                          type="button"
                          aria-label={`移除 ${item.title}`}
                          onClick={() => save(removeItem(trip, item.id))}
                        >
                          ×
                        </button>
                      </div>
                      <div className="tiny">
                        {categoryLabel[item.category]} · {item.durationHours}h
                      </div>
                      {item.note ? <p className="tiny">{item.note}</p> : null}
                      <div className="row" style={{ marginTop: 8 }}>
                        {day > 1 ? (
                          <button
                            className="chip"
                            type="button"
                            onClick={() => save(moveItem(trip, item.id, day - 1))}
                          >
                            前一天
                          </button>
                        ) : null}
                        {day < trip.days ? (
                          <button
                            className="chip"
                            type="button"
                            onClick={() => save(moveItem(trip, item.id, day + 1))}
                          >
                            后一天
                          </button>
                        ) : null}
                      </div>
                    </article>
                  ))
                )}
              </button>
            ))}
          </div>
        </section>

        <aside className="panel">
          <h2 className="section-title" style={{ fontSize: 24 }}>
            加入第 {selectedDay} 天
          </h2>
          {unusedPlaces.length === 0 ? (
            <p className="muted">目的地推荐都已加入。还可以自己写一项。</p>
          ) : (
            unusedPlaces.map((place) => (
              <article className="place panel" key={place.id} style={{ padding: 0, overflow: 'hidden' }}>
                <div className="place-media">
                  <img src={place.image} alt={place.name} />
                </div>
                <div>
                  <h3 style={{ fontSize: 18 }}>{place.name}</h3>
                  <div className="tiny">
                    {categoryLabel[place.category]} · {place.durationHours}h · {place.cost}
                  </div>
                </div>
                <button className="btn" type="button" onClick={() => addPlace(place.id)}>
                  加入
                </button>
              </article>
            ))
          )}
          <form onSubmit={onCustom} style={{ marginTop: 18 }}>
            <label className="field">
              <span>自定义事项</span>
              <input
                value={customTitle}
                placeholder="例如：租车去美山"
                onChange={(event) => setCustomTitle(event.target.value)}
              />
            </label>
            <div className="row" style={{ marginTop: 10 }}>
              <select
                value={customCategory}
                onChange={(event) => setCustomCategory(event.target.value as PlaceCategory)}
              >
                <option value="attraction">景点</option>
                <option value="food">美食</option>
                <option value="stay">住宿</option>
              </select>
              <button className="btn secondary" type="submit">
                添加到当天
              </button>
            </div>
          </form>
        </aside>
      </div>
    </main>
  )
}
