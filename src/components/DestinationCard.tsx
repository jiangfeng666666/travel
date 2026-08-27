import { Link } from 'react-router-dom'
import { categoryLabel, type Destination } from '../data/destinations'

export function DestinationCard({ destination }: { destination: Destination }) {
  return (
    <Link className="card" to={`/destination/${destination.id}`}>
      <div className="card-media">
        <img src={destination.hero} alt={destination.name} />
        <span className="stamp">{destination.country}</span>
      </div>
      <div className="card-body">
        <h3>{destination.name}</h3>
        <p className="muted" style={{ margin: 0 }}>
          {destination.tagline}
        </p>
        <div className="meta">
          <span>{destination.daysSuggested}</span>
          <span>{destination.bestSeason}</span>
          {destination.tags.slice(0, 2).map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <div className="tiny">
          {destination.places.slice(0, 3).map((place) => categoryLabel[place.category]).join(' · ')}
        </div>
      </div>
    </Link>
  )
}
