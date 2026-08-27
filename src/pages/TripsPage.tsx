import { Link } from 'react-router-dom'
import { formatDate, tripSummary } from '../lib/trips'
import { useTrips } from '../store'

export function TripsPage() {
  const { trips, remove } = useTrips()

  return (
    <main className="page">
      <div className="section-head">
        <div>
          <h1 className="section-title">我的行程</h1>
          <p className="muted">从目的地页点「开始规划」，就会出现在这里。</p>
        </div>
        <Link className="btn" to="/explore">
          新建行程
        </Link>
      </div>
      {trips.length === 0 ? (
        <div className="empty panel">
          <h3>还没有行程</h3>
          <p className="muted">先去发现页挑一个地方，生成 3–14 天的日程板。</p>
          <Link className="btn" to="/explore">
            去发现
          </Link>
        </div>
      ) : (
        <div className="grid cards">
          {trips.map((trip) => {
            const { destination, labels, filledDays } = tripSummary(trip)
            return (
              <article className="card" key={trip.id}>
                <Link to={`/trips/${trip.id}`} className="card-media">
                  <img src={destination?.hero} alt={trip.name} />
                  <span className="stamp">
                    {filledDays}/{trip.days} 天已排
                  </span>
                </Link>
                <div className="card-body">
                  <h3>
                    <Link to={`/trips/${trip.id}`}>{trip.name}</Link>
                  </h3>
                  <p className="muted" style={{ margin: 0 }}>
                    {destination?.name} · {formatDate(trip.startDate)} 出发
                  </p>
                  <div className="meta">
                    {labels.length ? labels.map((label) => <span key={label}>{label}</span>) : <span>还没加入景点</span>}
                  </div>
                  <div className="actions">
                    <Link className="btn" to={`/trips/${trip.id}`}>
                      继续编辑
                    </Link>
                    <button className="btn danger" type="button" onClick={() => remove(trip.id)}>
                      删除
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </main>
  )
}
