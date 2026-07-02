import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getListingById } from '../api/listingsApi'

function ListingDetail({ savedIds, onToggleSave }) {
  const { id } = useParams()
  const [listing, setListing] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadListing() {
      try {
        const apiListing = await getListingById(id)
        setListing(apiListing)
      } catch (err) {
        setError(err.message)
      } finally {
        setIsLoading(false)
      }
    }

    loadListing()
  }, [id])

  if (isLoading) {
    return (
      <section className="placeholder">
        <p className="eyebrow">Loading</p>
        <h1>Loading rental...</h1>
        <p>Please wait while the backend sends this listing.</p>
      </section>
    )
  }

  if (error || !listing) {
    return (
      <section className="placeholder">
        <p className="eyebrow">Not found</p>
        <h1>Rental not found.</h1>
        <p>This listing may not exist. Go back to Browse and choose another rental.</p>
        <Link className="button secondary" to="/listings">
          Back to listings
        </Link>
      </section>
    )
  }

  const isSaved = savedIds.includes(listing.id)

  return (
    <section className="detail-layout">
      <img className="detail-image" src={listing.image} alt={listing.title} />

      <div className="detail-content">
        <p className="eyebrow">{listing.location}</p>
        <h1>{listing.title}</h1>
        <p className="price">Rs. {listing.price.toLocaleString()} / month</p>
        <p className="listing-meta">
          {listing.bedrooms} bedroom - {listing.type}
        </p>
        <p className="detail-description">{listing.description}</p>

        <div className="amenity-list">
          {listing.amenities.map((amenity) => (
            <span key={amenity}>{amenity}</span>
          ))}
        </div>

        <div className="actions">
          <button
            className={isSaved ? 'save-button saved' : 'save-button'}
            type="button"
            onClick={() => onToggleSave(listing.id)}
          >
            {isSaved ? 'Saved' : 'Save'}
          </button>
          <Link className="button" to={`/inquiry/${listing.id}`}>
            Send inquiry
          </Link>
          <Link className="button secondary" to="/listings">
            Back to listings
          </Link>
        </div>
      </div>
    </section>
  )
}

export default ListingDetail
