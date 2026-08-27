import { Link } from 'react-router-dom'
import { DestinationCard } from '../components/DestinationCard'
import { getDestination } from '../data/destinations'
import { useFavorites } from '../store'

export function FavoritesPage() {
  const { ids, toggle } = useFavorites()
  const list = ids.map((id) => getDestination(id)).filter(Boolean)

  return (
    <main className="page">
      <div className="section-head">
        <div>
          <h1 className="section-title">收藏</h1>
          <p className="muted">先收着，等哪天突然想出门。</p>
        </div>
      </div>
      {list.length === 0 ? (
        <div className="empty panel">
          <h3>收藏夹是空的</h3>
          <p className="muted">在目的地页点「收藏」，就会出现在这里。</p>
          <Link className="btn" to="/explore">
            去发现
          </Link>
        </div>
      ) : (
        <div className="grid cards">
          {list.map((destination) =>
            destination ? (
              <div key={destination.id}>
                <DestinationCard destination={destination} />
                <button className="btn ghost" type="button" style={{ marginTop: 10 }} onClick={() => toggle(destination.id)}>
                  取消收藏
                </button>
              </div>
            ) : null,
          )}
        </div>
      )}
    </main>
  )
}
