import { useEffect, useState } from 'react'
import { getListings } from '../api/listingsApi'
import ListingCard from '../components/ListingCard'

function Saved({ savedIds, onToggleSave }) {
  const [listings, setListings] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadListings() {
      try {
        const apiListings = await getListings()
        setListings(apiListings)
      } catch (err) {
        setError(err.message)
      } finally {
        setIsLoading(false)
      }
    }

    loadListings()
  }, [])

  const savedListings = listings.filter((listing) => savedIds.includes(listing.id))

  return (
    <section>
      <div className="page-heading">
        <p className="eyebrow">Saved</p>
        <h1>Your saved rentals</h1>
        <p className="lead">
          These are the homes you marked as favorites during this session.
        </p>
      </div>

      {isLoading ? (
        <div className="placeholder">
          <h2>Loading saved rentals...</h2>
          <p>Please wait while the backend sends the listing data.</p>
        </div>
      ) : error ? (
        <div className="placeholder">
          <h2>Could not load saved rentals.</h2>
          <p>{error}</p>
        </div>
      ) : savedListings.length === 0 ? (
        <div className="placeholder">
          <h2>No saved rentals yet.</h2>
          <p>Go to Browse and click Save on a rental card.</p>
        </div>
      ) : (
        <div className="listing-grid">
          {savedListings.map((listing) => (
            <ListingCard
              key={listing.id}
              listing={listing}
              isSaved={true}
              onToggleSave={onToggleSave}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default Saved
