import ListingCard from '../components/ListingCard'
import { listings } from '../data/listings'

function Saved({ savedIds, onToggleSave }) {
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

      {savedListings.length === 0 ? (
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
