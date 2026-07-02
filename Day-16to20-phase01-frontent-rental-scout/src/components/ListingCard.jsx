import { Link } from 'react-router-dom'

function ListingCard({ listing, isSaved, onToggleSave }) {
  return (
    <article className="listing-card">
      <img src={listing.image} alt={listing.title} />

      <div className="listing-card-body">
        <h3>{listing.title}</h3>
        <p className="listing-meta">
          {listing.location} - {listing.bedrooms} bedroom - {listing.type}
        </p>
        <p className="price">Rs. {listing.price.toLocaleString()} / month</p>

        <div className="card-actions">
          <Link className="button secondary" to={`/listings/${listing.id}`}>
            View details
          </Link>
          <button
            className={isSaved ? 'save-button saved' : 'save-button'}
            type="button"
            onClick={() => onToggleSave(listing.id)}
          >
            {isSaved ? 'Saved' : 'Save'}
          </button>
        </div>
      </div>
    </article>
  )
}

export default ListingCard
